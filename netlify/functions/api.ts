import type { Handler, HandlerEvent } from "@netlify/functions";
import { randomBytes, randomInt, createHash, createHmac, pbkdf2, timingSafeEqual, randomUUID } from "node:crypto";
import { promisify } from "node:util";
import { Pool } from "pg";
import nodemailer, { type Transporter } from "nodemailer";
import { getRequiredDocumentKeys, isActiveService, isDocumentKeyForService } from "../../src/data/applicationRequirements";

const hashPassword = promisify(pbkdf2);
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;
const OTP_TTL_MINUTES = 5;
const MAX_DOCUMENT_BYTES = 2 * 1024 * 1024;
const STAFF_LOGIN_EMAILS = new Set(["salsanabilaaa012@gmail.com", "230660221021@student.unsap.ac.id"]);
const STAFF_LOGIN_EMAIL_LIST = Array.from(STAFF_LOGIN_EMAILS).join(" dan ");
const pool = new Pool({
	connectionString: process.env.DATABASE_URL,
	ssl: process.env.PGSSLMODE === "disable" ? false : { rejectUnauthorized: false },
	max: 5,
	idleTimeoutMillis: 10_000,
});
let schemaPromise: Promise<void> | null = null;
let mailTransport: Transporter | null = null;

class ApiError extends Error {
	constructor(public status: number, message: string) {
		super(message);
	}
}

function isAllowedStaffEmail(email: string) {
	return STAFF_LOGIN_EMAILS.has(email.toLowerCase());
}

type UserRow = {
	id: string;
	email: string;
	name: string;
	role: "applicant" | "staff";
	phone: string | null;
	address: string | null;
	email_notifications: boolean;
};

function json(statusCode: number, body: unknown, headers: Record<string, string> = {}) {
	return {
		statusCode,
		headers: {
			"content-type": "application/json; charset=utf-8",
			"cache-control": "no-store",
			...headers,
		},
		body: JSON.stringify(body),
	};
}

async function ensureSchema() {
	if (!process.env.DATABASE_URL) {
		throw new ApiError(503, "DATABASE_URL belum dikonfigurasi pada environment backend.");
	}
	if (!schemaPromise) {
		schemaPromise = pool.query(`
			CREATE TABLE IF NOT EXISTS users (
				id UUID PRIMARY KEY,
				email TEXT NOT NULL,
				password_hash TEXT NOT NULL,
				password_salt TEXT NOT NULL,
				name TEXT NOT NULL,
				role TEXT NOT NULL CHECK (role IN ('applicant', 'staff')),
				phone TEXT,
				address TEXT,
				email_notifications BOOLEAN NOT NULL DEFAULT TRUE,
				email_verified_at TIMESTAMPTZ,
				created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
			);
			CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique ON users (LOWER(email));
			CREATE TABLE IF NOT EXISTS otp_challenges (
				email TEXT NOT NULL,
				role TEXT NOT NULL,
				purpose TEXT NOT NULL,
				code_hash TEXT NOT NULL,
				expires_at TIMESTAMPTZ NOT NULL,
				attempts INTEGER NOT NULL DEFAULT 0,
				created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
				PRIMARY KEY (email, role, purpose)
			);
			CREATE TABLE IF NOT EXISTS sessions (
				token_hash TEXT PRIMARY KEY,
				user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
				expires_at TIMESTAMPTZ NOT NULL,
				created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
			);
			CREATE TABLE IF NOT EXISTS applications (
				id TEXT PRIMARY KEY,
				applicant_id UUID NOT NULL REFERENCES users(id),
				applicant_name TEXT NOT NULL,
				applicant_email TEXT NOT NULL,
				phone TEXT NOT NULL,
				service TEXT NOT NULL,
				status TEXT NOT NULL CHECK (status IN ('Draft', 'Menunggu', 'Kurang', 'Lengkap', 'Ditolak')),
				documents JSONB NOT NULL DEFAULT '{}'::jsonb,
				created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
			);
			CREATE TABLE IF NOT EXISTS application_documents (
				id UUID PRIMARY KEY,
				application_id TEXT NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
				document_key TEXT NOT NULL,
				file_name TEXT NOT NULL,
				mime_type TEXT NOT NULL,
				content BYTEA NOT NULL,
				created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
				UNIQUE (application_id, document_key)
			);
			ALTER TABLE applications ADD COLUMN IF NOT EXISTS child_over_five BOOLEAN;
			CREATE INDEX IF NOT EXISTS applications_applicant_created_idx ON applications (applicant_id, created_at DESC);
			CREATE INDEX IF NOT EXISTS applications_status_created_idx ON applications (status, created_at);
			CREATE UNIQUE INDEX IF NOT EXISTS applications_one_draft_per_applicant_idx
				ON applications (applicant_id) WHERE status = 'Draft';
			DELETE FROM application_documents d USING applications a
			WHERE d.application_id = a.id
			  AND NOT ((a.service = 'KK' AND d.document_key IN ('ktp', 'domisili'))
			           OR (a.service = 'KIA' AND d.document_key IN ('ktp', 'npwp', 'domisili', 'foto')));
			UPDATE applications a
			SET documents = COALESCE((
				SELECT jsonb_object_agg(e.key, e.value)
				FROM jsonb_each(a.documents) AS e(key, value)
				WHERE (a.service = 'KK' AND e.key IN ('ktp', 'domisili'))
				   OR (a.service = 'KIA' AND e.key IN ('ktp', 'npwp', 'domisili', 'foto'))
			), '{}'::jsonb)
			WHERE a.service NOT IN ('KK', 'KIA')
			   OR EXISTS (
					SELECT 1
					FROM jsonb_each(a.documents) AS e(key, value)
					WHERE NOT ((a.service = 'KK' AND e.key IN ('ktp', 'domisili'))
					           OR (a.service = 'KIA' AND e.key IN ('ktp', 'npwp', 'domisili', 'foto')))
			   );
		`).then(() => undefined).catch((error: unknown) => {
			schemaPromise = null;
			throw error;
		});
	}
	await schemaPromise;
}

function parseJson(event: HandlerEvent): Record<string, unknown> {
	if (!event.body) return {};
	const raw = event.isBase64Encoded ? Buffer.from(event.body, "base64").toString("utf8") : event.body;
	try {
		const parsed: unknown = JSON.parse(raw);
		if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
			throw new ApiError(400, "Format permintaan tidak valid.");
		}
		return parsed as Record<string, unknown>;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new ApiError(400, "Format JSON permintaan tidak valid.");
	}
}

function text(value: unknown, label: string, maxLength: number): string {
	if (typeof value !== "string" || !value.trim() || value.trim().length > maxLength) {
		throw new ApiError(400, `${label} wajib diisi dengan benar.`);
	}
	return value.trim();
}

function requestPath(event: HandlerEvent) {
	const urlPath = new URL(event.rawUrl).pathname;
	return urlPath
		.replace(/^\/\.netlify\/functions\/api/, "")
		.replace(/^\/api/, "") || "/";
}

function hashToken(token: string) {
	return createHash("sha256").update(token).digest("hex");
}

function hashOtp(email: string, role: string, purpose: string, code: string) {
	const pepper = process.env.OTP_PEPPER;
	if (!pepper) throw new ApiError(503, "OTP_PEPPER belum dikonfigurasi pada environment backend.");
	return createHmac("sha256", pepper).update(`${email}:${role}:${purpose}:${code}`).digest("hex");
}

function constantTimeEqual(left: string, right: string) {
	const leftBuffer = Buffer.from(left);
	const rightBuffer = Buffer.from(right);
	return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

async function passwordDigest(password: string, salt: string) {
	return (await hashPassword(password, salt, 310_000, 64, "sha512")).toString("hex");
}

function transporter() {
	const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env;
	if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD || !process.env.MAIL_FROM) {
		throw new ApiError(503, "Konfigurasi SMTP belum lengkap. Atur SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, dan MAIL_FROM.");
	}
	const port = Number(SMTP_PORT);
	if (!Number.isInteger(port) || port < 1 || port > 65535) {
		throw new ApiError(503, "SMTP_PORT harus berupa nomor port yang valid.");
	}
	if (!mailTransport) {
		const secure = port === 465 || (process.env.SMTP_SECURE === "true" && port !== 587);
		mailTransport = nodemailer.createTransport({
			host: SMTP_HOST,
			port,
			secure,
			requireTLS: port === 587,
			auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
		});
	}
	return mailTransport;
}

async function sendEmail(options: { to: string; subject: string; text: string; attachments?: Array<{ filename: string; content: Buffer }> }) {
	let result: Awaited<ReturnType<Transporter["sendMail"]>>;
	try {
		result = await transporter().sendMail({ from: process.env.MAIL_FROM, ...options });
	} catch (error) {
		console.error("Email delivery failed.", error);
		throw new ApiError(503, "Email gagal dikirim. Periksa konfigurasi SMTP dan pastikan alamat penerima diizinkan oleh penyedia email.");
	}
	if (result.accepted.length === 0) {
		throw new ApiError(503, "Penyedia email menolak alamat penerima. Periksa verifikasi alamat penerima pada layanan SMTP.");
	}
}

function cookieToken(event: HandlerEvent) {
	const cookieHeader = event.headers.cookie ?? event.headers.Cookie ?? "";
	const cookie = cookieHeader.split(";").map((part) => part.trim()).find((part) => part.startsWith("portal_session="));
	return cookie?.slice("portal_session=".length) ?? "";
}

function sessionCookie(token: string) {
	const secure = process.env.CONTEXT === "production" ? "; Secure" : "";
	return `portal_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secure}`;
}

function publicUser(user: UserRow) {
	return {
		id: user.id,
		email: user.email,
		name: user.name,
		role: user.role,
		phone: user.phone ?? "",
		address: user.address ?? "",
		emailNotifications: user.email_notifications,
	};
}

async function requireUser(event: HandlerEvent, role?: UserRow["role"]) {
	const token = cookieToken(event);
	if (!token) throw new ApiError(401, "Sesi berakhir. Silakan masuk kembali.");
	const result = await pool.query<UserRow & { expires_at: Date }>(
		`SELECT u.id, u.email, u.name, u.role, u.phone, u.address, u.email_notifications, s.expires_at
		 FROM sessions s JOIN users u ON u.id = s.user_id
		 WHERE s.token_hash = $1 AND s.expires_at > NOW()`,
		[hashToken(token)],
	);
	const user = result.rows[0];
	if (!user) throw new ApiError(401, "Sesi berakhir. Silakan masuk kembali.");
	if (role && user.role !== role) throw new ApiError(403, "Akun tidak memiliki akses ke fitur ini.");
	if (user.role === "staff" && !isAllowedStaffEmail(user.email)) {
		throw new ApiError(401, "Sesi Petugas tidak lagi diizinkan. Silakan masuk menggunakan email Petugas yang terdaftar.");
	}
	return user;
}

async function createOtp(email: string, role: string, purpose: string) {
	const previous = await pool.query<{ created_at: Date }>(
		"SELECT created_at FROM otp_challenges WHERE email = $1 AND role = $2 AND purpose = $3",
		[email, role, purpose],
	);
	if (previous.rows[0] && Date.now() - previous.rows[0].created_at.getTime() < 45_000) {
		throw new ApiError(429, "Tunggu sebentar sebelum meminta kode OTP baru.");
	}
	const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
	await pool.query(
		`INSERT INTO otp_challenges (email, role, purpose, code_hash, expires_at, attempts, created_at)
		 VALUES ($1, $2, $3, $4, NOW() + INTERVAL '${OTP_TTL_MINUTES} minutes', 0, NOW())
		 ON CONFLICT (email, role, purpose) DO UPDATE
		 SET code_hash = EXCLUDED.code_hash, expires_at = EXCLUDED.expires_at, attempts = 0, created_at = NOW()`,
		[email, role, purpose, hashOtp(email, role, purpose, code)],
	);
	try {
		await sendEmail({
			to: email,
			subject: "Kode verifikasi Sistem Checklist",
			text: `Kode verifikasi Anda: ${code}\n\nKode berlaku selama ${OTP_TTL_MINUTES} menit. Jangan bagikan kode ini kepada siapa pun.`,
		});
	} catch (error) {
		await pool.query("DELETE FROM otp_challenges WHERE email = $1 AND role = $2 AND purpose = $3", [email, role, purpose]);
		throw error;
	}
}

async function verifyOtp(email: string, role: string, purpose: string, code: string) {
	const result = await pool.query<{ code_hash: string; attempts: number }>(
		`SELECT code_hash, attempts FROM otp_challenges
		 WHERE email = $1 AND role = $2 AND purpose = $3 AND expires_at > NOW()`,
		[email, role, purpose],
	);
	const challenge = result.rows[0];
	if (!challenge || challenge.attempts >= 5) throw new ApiError(401, "Kode OTP salah atau kedaluwarsa.");
	if (!constantTimeEqual(challenge.code_hash, hashOtp(email, role, purpose, code))) {
		await pool.query(
			"UPDATE otp_challenges SET attempts = attempts + 1 WHERE email = $1 AND role = $2 AND purpose = $3",
			[email, role, purpose],
		);
		throw new ApiError(401, "Kode OTP salah atau kedaluwarsa.");
	}
	await pool.query("DELETE FROM otp_challenges WHERE email = $1 AND role = $2 AND purpose = $3", [email, role, purpose]);
}

async function createSession(user: UserRow) {
	const token = randomBytes(32).toString("base64url");
	await pool.query(
		"INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, NOW() + INTERVAL '30 days')",
		[hashToken(token), user.id],
	);
	return json(200, { user: publicUser(user) }, { "set-cookie": sessionCookie(token) });
}

function mapApplication(row: Record<string, unknown>) {
	const createdAt = row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at);
	const service = String(row.service);
	const documents = typeof row.documents === "object" && row.documents !== null
		? Object.fromEntries(
			Object.entries(row.documents as Record<string, unknown>)
				.filter(([key, name]) => isDocumentKeyForService(service, key) && typeof name === "string"),
		)
		: {};
	return {
		id: row.id,
		applicantEmail: row.applicant_email,
		applicantName: row.applicant_name,
		phone: row.phone,
		service,
		status: row.status,
		createdAt,
		documents,
		childOverFive: typeof row.child_over_five === "boolean" ? row.child_over_five : null,
		emailNotificationSent: row.email_notification_sent,
	};
}

async function notifyStatusChange(email: string, applicationId: string, service: string, status: string) {
	try {
		await sendEmail({
			to: email,
			subject: `Pembaruan status permohonan ${applicationId}`,
			text: `Status permohonan ${applicationId} untuk layanan ${service} telah diperbarui menjadi: ${status}.\n\nSilakan masuk ke Sistem Checklist untuk melihat detail.`,
		});
		return { emailNotificationSent: true };
	} catch (error) {
		console.error("Status email notification failed.", error);
		return { emailNotificationSent: false, emailNotificationError: "Status tersimpan, tetapi email notifikasi gagal dikirim." };
	}
}

async function handle(event: HandlerEvent) {
	const method = event.httpMethod.toUpperCase();
	const path = requestPath(event);
	const segments = path.split("/").filter(Boolean).map(decodeURIComponent);

	if (method === "GET" && path === "/health") {
		await pool.query("SELECT 1");
		return json(200, { ok: true });
	}

	if (method === "POST" && path === "/auth/register") {
		const body = parseJson(event);
		const name = text(body.name, "Nama", 120);
		const email = text(body.email, "Email", 254).toLowerCase();
		if (typeof body.password !== "string" || !body.password) throw new ApiError(400, "Kata sandi wajib diisi.");
		const password = body.password;
		const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 40) : "";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "Format email tidak valid.");
		if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
			throw new ApiError(400, "Kata sandi harus minimal 8 karakter dan memuat huruf besar, huruf kecil, serta angka.");
		}
		const salt = randomBytes(16).toString("hex");
		try {
			await pool.query(
				"INSERT INTO users (id, email, password_hash, password_salt, name, role, phone) VALUES ($1, $2, $3, $4, $5, 'applicant', $6)",
				[randomUUID(), email, await passwordDigest(password, salt), salt, name, phone],
			);
		} catch (error) {
			if ((error as { code?: string }).code === "23505") throw new ApiError(409, "Email tersebut sudah terdaftar.");
			throw error;
		}
		return json(201, { message: "Akun berhasil dibuat. Masuk untuk menerima kode OTP melalui email." });
	}

	if (method === "POST" && path === "/auth/login/request-otp") {
		const body = parseJson(event);
		const email = text(body.email, "Email", 254).toLowerCase();
		if (typeof body.password !== "string" || !body.password) throw new ApiError(400, "Kata sandi wajib diisi.");
		const password = body.password;
		const role = body.role;
		if (role !== "applicant" && role !== "staff") throw new ApiError(400, "Jenis akun tidak valid.");
		if (role === "staff" && !isAllowedStaffEmail(email)) {
			throw new ApiError(403, `Login Petugas hanya tersedia untuk ${STAFF_LOGIN_EMAIL_LIST}.`);
		}
		const result = await pool.query<UserRow & { password_hash: string; password_salt: string }>(
			"SELECT id, email, name, role, phone, address, email_notifications, password_hash, password_salt FROM users WHERE LOWER(email) = $1 AND role = $2",
			[email, role],
		);
		const user = result.rows[0];
		const candidate = user ? await passwordDigest(password, user.password_salt) : await passwordDigest(password, "invalid-account-salt");
		if (!user || !constantTimeEqual(user.password_hash, candidate)) throw new ApiError(401, "Email atau kata sandi tidak cocok.");
		await createOtp(email, role, "login");
		return json(200, { message: `Kode OTP telah dikirim ke ${email}.` });
	}

	if (method === "POST" && path === "/auth/login/verify-otp") {
		const body = parseJson(event);
		const email = text(body.email, "Email", 254).toLowerCase();
		const role = body.role;
		const code = text(body.code, "Kode OTP", 6);
		if ((role !== "applicant" && role !== "staff") || !/^\d{6}$/.test(code)) throw new ApiError(400, "Email, peran, atau kode OTP tidak valid.");
		if (role === "staff" && !isAllowedStaffEmail(email)) {
			throw new ApiError(403, `Login Petugas hanya tersedia untuk ${STAFF_LOGIN_EMAIL_LIST}.`);
		}
		await verifyOtp(email, role, "login", code);
		const result = await pool.query<UserRow>(
			`UPDATE users SET email_verified_at = COALESCE(email_verified_at, NOW())
			 WHERE LOWER(email) = $1 AND role = $2
			 RETURNING id, email, name, role, phone, address, email_notifications`,
			[email, role],
		);
		const user = result.rows[0];
		if (!user) throw new ApiError(401, "Akun tidak ditemukan.");
		return createSession(user);
	}

	if (method === "POST" && path === "/auth/password-reset/request") {
		const email = text(parseJson(event).email, "Email", 254).toLowerCase();
		const result = await pool.query<{ role: string }>("SELECT role FROM users WHERE LOWER(email) = $1", [email]);
		const account = result.rows[0];
		if (account && (account.role !== "staff" || isAllowedStaffEmail(email))) {
			await createOtp(email, account.role, "password-reset");
		}
		return json(200, { message: "Jika email terdaftar, kode pemulihan telah dikirim." });
	}

	if (method === "POST" && path === "/auth/password-reset/confirm") {
		const body = parseJson(event);
		const email = text(body.email, "Email", 254).toLowerCase();
		const code = text(body.code, "Kode OTP", 6);
		if (typeof body.password !== "string" || !body.password) throw new ApiError(400, "Kata sandi wajib diisi.");
		const password = body.password;
		if (!/^\d{6}$/.test(code)) throw new ApiError(400, "Kode OTP harus terdiri dari 6 angka.");
		if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
			throw new ApiError(400, "Kata sandi harus minimal 8 karakter dan memuat huruf besar, huruf kecil, serta angka.");
		}
		const account = await pool.query<{ role: string }>("SELECT role FROM users WHERE LOWER(email) = $1", [email]);
		if (!account.rows[0]) throw new ApiError(401, "Kode OTP salah atau kedaluwarsa.");
		if (account.rows[0].role === "staff" && !isAllowedStaffEmail(email)) {
			throw new ApiError(401, "Kode OTP salah atau kedaluwarsa.");
		}
		await verifyOtp(email, account.rows[0].role, "password-reset", code);
		const salt = randomBytes(16).toString("hex");
		await pool.query(
			"UPDATE users SET password_hash = $1, password_salt = $2 WHERE LOWER(email) = $3",
			[await passwordDigest(password, salt), salt, email],
		);
		await pool.query("DELETE FROM sessions WHERE user_id = (SELECT id FROM users WHERE LOWER(email) = $1)", [email]);
		return json(200, { message: "Kata sandi berhasil diubah.", role: account.rows[0].role });
	}

	if (method === "POST" && path === "/auth/logout") {
		const token = cookieToken(event);
		if (token) await pool.query("DELETE FROM sessions WHERE token_hash = $1", [hashToken(token)]);
		return json(200, { message: "Sesi berakhir." }, { "set-cookie": "portal_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" });
	}

	if (method === "GET" && path === "/auth/me") {
		const user = await requireUser(event);
		return json(200, { user: publicUser(user) });
	}

	if (method === "POST" && path === "/auth/password/change") {
		const user = await requireUser(event);
		const body = parseJson(event);
		if (typeof body.currentPassword !== "string" || !body.currentPassword) {
			throw new ApiError(400, "Kata sandi saat ini wajib diisi.");
		}
		if (typeof body.newPassword !== "string" || body.newPassword.length < 8 ||
			!/[A-Z]/.test(body.newPassword) || !/[a-z]/.test(body.newPassword) || !/[0-9]/.test(body.newPassword)) {
			throw new ApiError(400, "Kata sandi baru harus minimal 8 karakter dan memuat huruf besar, huruf kecil, serta angka.");
		}
		const account = await pool.query<{ password_hash: string; password_salt: string }>(
			"SELECT password_hash, password_salt FROM users WHERE id = $1",
			[user.id],
		);
		const row = account.rows[0];
		if (!row || !constantTimeEqual(row.password_hash, await passwordDigest(body.currentPassword, row.password_salt))) {
			throw new ApiError(401, "Kata sandi saat ini tidak cocok.");
		}
		const salt = randomBytes(16).toString("hex");
		await pool.query(
			"UPDATE users SET password_hash = $1, password_salt = $2 WHERE id = $3",
			[await passwordDigest(body.newPassword, salt), salt, user.id],
		);
		const token = cookieToken(event);
		await pool.query("DELETE FROM sessions WHERE user_id = $1 AND token_hash <> $2", [user.id, hashToken(token)]);
		return json(200, { message: "Kata sandi berhasil diubah." });
	}

	if (method === "PATCH" && path === "/auth/profile") {
		const user = await requireUser(event);
		const body = parseJson(event);
		const phone = body.phone === undefined ? null : text(body.phone, "Nomor telepon", 40);
		const address = body.address === undefined ? null : text(body.address, "Alamat", 300);
		const emailNotifications = typeof body.emailNotifications === "boolean" ? body.emailNotifications : null;
		if (body.emailNotifications !== undefined && emailNotifications === null) throw new ApiError(400, "Preferensi email tidak valid.");
		const result = await pool.query<UserRow>(
			`UPDATE users
			 SET phone = COALESCE($1, phone), address = COALESCE($2, address),
			     email_notifications = COALESCE($3, email_notifications)
			 WHERE id = $4
			 RETURNING id, email, name, role, phone, address, email_notifications`,
			[phone, address, emailNotifications, user.id],
		);
		return json(200, { user: publicUser(result.rows[0]) });
	}

	if (segments[0] === "applications" && segments[1] === "draft" && segments.length === 2 && method === "GET") {
		const user = await requireUser(event, "applicant");
		const result = await pool.query(
			"SELECT * FROM applications WHERE applicant_id = $1 AND status = 'Draft'",
			[user.id],
		);
		return json(200, { application: result.rows[0] ? mapApplication(result.rows[0]) : null });
	}

	if (segments[0] === "applications" && segments[1] === "draft" && segments.length === 2 && method === "PUT") {
		const user = await requireUser(event, "applicant");
		const body = parseJson(event);
		const service = text(body.service, "Layanan", 100);
		if (!isActiveService(service)) throw new ApiError(400, "Layanan hanya dapat berupa KK atau KIA.");
		const childOverFive = service === "KIA" && typeof body.childOverFive === "boolean" ? body.childOverFive : null;
		const phone = text(body.phone, "Nomor telepon", 40);
		const existing = await pool.query(
			"SELECT id FROM applications WHERE applicant_id = $1 AND status = 'Draft'",
			[user.id],
		);
		if (existing.rows[0]) {
			const updated = await pool.query(
				"UPDATE applications SET service = $1, phone = $2, child_over_five = $3 WHERE id = $4 RETURNING *",
				[service, phone, childOverFive, existing.rows[0].id],
			);
			return json(200, { application: mapApplication(updated.rows[0]) });
		}
		const id = `${service}-${new Date().getFullYear()}-${randomBytes(4).toString("hex").toUpperCase()}`;
		const created = await pool.query(
			`INSERT INTO applications (id, applicant_id, applicant_name, applicant_email, phone, service, status, child_over_five)
			 VALUES ($1, $2, $3, $4, $5, $6, 'Draft', $7) RETURNING *`,
			[id, user.id, user.name, user.email, phone, service, childOverFive],
		);
		return json(201, { application: mapApplication(created.rows[0]) });
	}

	if (segments[0] === "applications" && segments[1] === "draft" && segments[2] === "documents" && segments.length === 4 && method === "DELETE") {
		const user = await requireUser(event, "applicant");
		const documentKey = segments[3];
		const draft = await pool.query<{ id: string; service: string }>(
			"SELECT id, service FROM applications WHERE applicant_id = $1 AND status = 'Draft'",
			[user.id],
		);
		if (!draft.rows[0] || !isDocumentKeyForService(draft.rows[0].service, documentKey)) {
			throw new ApiError(400, "Jenis dokumen tidak valid untuk layanan ini.");
		}
		const result = await pool.query(
			`DELETE FROM application_documents d USING applications a
			 WHERE d.application_id = a.id AND a.applicant_id = $1 AND a.status = 'Draft'
			   AND d.application_id = $3
			   AND d.document_key = $2`,
			[user.id, documentKey, draft.rows[0].id],
		);
		await pool.query(
			`UPDATE applications SET documents = documents - $1
			 WHERE id = $2`,
			[documentKey, draft.rows[0].id],
		);
		return json(200, { deleted: Boolean(result.rowCount) });
	}

	if (method === "GET" && path === "/public/status") {
		const url = new URL(event.rawUrl);
		const id = text(url.searchParams.get("id"), "ID permohonan", 120);
		const email = text(url.searchParams.get("email"), "Email", 254).toLowerCase();
		const result = await pool.query(
			`SELECT id, service, status, created_at FROM applications
			 WHERE LOWER(id) = LOWER($1) AND LOWER(applicant_email) = $2 AND status <> 'Draft'`,
			[id, email],
		);
		if (!result.rows[0]) throw new ApiError(404, "Permohonan tidak ditemukan. Periksa kembali ID dan email.");
		return json(200, {
			id: result.rows[0].id,
			service: result.rows[0].service,
			status: result.rows[0].status,
			createdAt: new Date(result.rows[0].created_at).toISOString(),
		});
	}

	if (method === "POST" && path === "/admin/staff") {
		const bootstrapToken = process.env.BOOTSTRAP_TOKEN;
		const provided = event.headers["x-bootstrap-token"] ?? event.headers["X-Bootstrap-Token"] ?? "";
		if (!bootstrapToken || !constantTimeEqual(bootstrapToken, provided)) throw new ApiError(403, "Token bootstrap tidak valid.");
		const body = parseJson(event);
		const name = text(body.name, "Nama petugas", 120);
		const email = text(body.email, "Email petugas", 254).toLowerCase();
		const password = text(body.password, "Kata sandi", 200);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "Format email tidak valid.");
		if (!isAllowedStaffEmail(email)) {
			throw new ApiError(400, `Akun Petugas hanya dapat dibuat untuk ${STAFF_LOGIN_EMAIL_LIST}.`);
		}
		if (password.length < 8 || !/[a-z]/i.test(password) || !/[0-9]/.test(password)) {
			throw new ApiError(400, "Kata sandi Petugas harus minimal 8 karakter serta mengandung huruf dan angka.");
		}
		const salt = randomBytes(16).toString("hex");
		try {
			await pool.query(
				"INSERT INTO users (id, email, password_hash, password_salt, name, role) VALUES ($1, $2, $3, $4, $5, 'staff')",
				[randomUUID(), email, await passwordDigest(password, salt), salt, name],
			);
		} catch (error) {
			if ((error as { code?: string }).code === "23505") throw new ApiError(409, "Email tersebut sudah terdaftar.");
			throw error;
		}
		return json(201, { message: "Akun Petugas berhasil dibuat." });
	}

	if (method === "GET" && path === "/applications") {
		const user = await requireUser(event);
		const query = user.role === "staff"
			? await pool.query("SELECT * FROM applications WHERE status <> 'Draft' ORDER BY created_at DESC")
			: await pool.query("SELECT * FROM applications WHERE applicant_id = $1 ORDER BY created_at DESC", [user.id]);
		return json(200, { applications: query.rows.map(mapApplication) });
	}

	if (method === "POST" && path === "/applications") {
		const user = await requireUser(event, "applicant");
		const body = parseJson(event);
		const service = text(body.service, "Layanan", 100);
		if (!isActiveService(service)) throw new ApiError(400, "Layanan hanya dapat berupa KK atau KIA.");
		const childOverFive = service === "KIA" && typeof body.childOverFive === "boolean" ? body.childOverFive : null;
		const phone = text(body.phone, "Nomor telepon", 40);
		const id = `${service}-${new Date().getFullYear()}-${randomBytes(4).toString("hex").toUpperCase()}`;
		const created = await pool.query(
			`INSERT INTO applications (id, applicant_id, applicant_name, applicant_email, phone, service, status, child_over_five)
			 VALUES ($1, $2, $3, $4, $5, $6, 'Draft', $7) RETURNING *`,
			[id, user.id, user.name, user.email, phone, service, childOverFive],
		);
		return json(201, { application: mapApplication(created.rows[0]) });
	}

	if (segments[0] === "applications" && segments.length === 4 && segments[2] === "documents" && method === "GET") {
		const user = await requireUser(event);
		const [applicationId, documentKey] = [segments[1], segments[3]];
		const result = await pool.query<{ applicant_id: string; service: string; file_name: string; mime_type: string; content: Buffer }>(
			`SELECT a.applicant_id, a.service, d.file_name, d.mime_type, d.content
			 FROM applications a JOIN application_documents d ON d.application_id = a.id
			 WHERE a.id = $1 AND d.document_key = $2`,
			[applicationId, documentKey],
		);
		const document = result.rows[0];
		if (!document || !isDocumentKeyForService(document.service, documentKey)) {
			throw new ApiError(404, "Dokumen tidak ditemukan.");
		}
		if (!document || (user.role !== "staff" && document.applicant_id !== user.id)) {
			throw new ApiError(404, "Dokumen tidak ditemukan.");
		}
		const safeName = document.file_name.replace(/["\\]/g, "_");
		return {
			statusCode: 200,
			headers: {
				"content-type": document.mime_type,
				"content-disposition": `attachment; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(document.file_name)}`,
				"cache-control": "no-store",
				"x-content-type-options": "nosniff",
			},
			body: document.content.toString("base64"),
			isBase64Encoded: true,
		};
	}

	if (segments[0] === "applications" && segments.length === 4 && segments[2] === "documents" && method === "PUT") {
		const user = await requireUser(event, "applicant");
		const [applicationId, documentKey] = [segments[1], segments[3]];
		const application = await pool.query<{ applicant_id: string; status: string; documents: Record<string, string> }>(
			"SELECT applicant_id, status, service, documents FROM applications WHERE id = $1",
			[applicationId],
		);
		if (!application.rows[0] || application.rows[0].applicant_id !== user.id) throw new ApiError(404, "Permohonan tidak ditemukan.");
		if (!isDocumentKeyForService(application.rows[0].service, documentKey)) {
			throw new ApiError(400, "Jenis dokumen tidak valid untuk layanan ini.");
		}
		if (application.rows[0].status !== "Draft" && application.rows[0].status !== "Kurang") {
			throw new ApiError(409, "Dokumen hanya dapat diunggah pada draft atau permohonan yang memerlukan perbaikan.");
		}
		const bytes = event.body ? (event.isBase64Encoded ? Buffer.from(event.body, "base64") : Buffer.from(event.body, "binary")) : Buffer.alloc(0);
		if (bytes.length === 0 || bytes.length > MAX_DOCUMENT_BYTES) throw new ApiError(400, "Ukuran dokumen wajib antara 1 byte dan 2 MB.");
		const mimeType = (event.headers["content-type"] ?? event.headers["Content-Type"] ?? "").split(";")[0].toLowerCase();
		const rawName = event.headers["x-file-name"] ?? event.headers["X-File-Name"] ?? "dokumen";
		let fileName = "dokumen";
		try {
			fileName = decodeURIComponent(rawName).replace(/[\\/\0]/g, "").slice(0, 160) || "dokumen";
		} catch {
			throw new ApiError(400, "Nama file tidak valid.");
		}
		const isPdf = mimeType === "application/pdf" && bytes.subarray(0, 5).toString() === "%PDF-";
		const isJpeg = mimeType === "image/jpeg" && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
		const isPng = mimeType === "image/png" && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
		if (!isPdf && !isJpeg && !isPng) throw new ApiError(400, "Hanya dokumen PDF, JPG, atau PNG yang dapat diunggah.");
		await pool.query(
			`INSERT INTO application_documents (id, application_id, document_key, file_name, mime_type, content)
			 VALUES ($1, $2, $3, $4, $5, $6)
			 ON CONFLICT (application_id, document_key) DO UPDATE
			 SET file_name = EXCLUDED.file_name, mime_type = EXCLUDED.mime_type, content = EXCLUDED.content, created_at = NOW()`,
			[randomUUID(), applicationId, documentKey, fileName, mimeType, bytes],
		);
		const documents = { ...application.rows[0].documents, [documentKey]: fileName };
		await pool.query("UPDATE applications SET documents = $1::jsonb WHERE id = $2", [JSON.stringify(documents), applicationId]);
		return json(200, { document: { key: documentKey, name: fileName } });
	}

	if (segments[0] === "applications" && segments.length === 3 && segments[2] === "resubmit" && method === "POST") {
		const user = await requireUser(event, "applicant");
		const application = await pool.query(
			"SELECT * FROM applications WHERE id = $1 AND applicant_id = $2 AND status = 'Kurang'",
			[segments[1], user.id],
		);
		const row = application.rows[0];
		if (!row) throw new ApiError(404, "Permohonan yang memerlukan perbaikan tidak ditemukan.");
		const body = parseJson(event);
		const childOverFive = row.service === "KIA" && typeof body.childOverFive === "boolean"
			? body.childOverFive
			: row.child_over_five;
		if (row.service === "KIA" && typeof childOverFive !== "boolean") {
			throw new ApiError(400, "Tentukan apakah anak berusia di atas 5 tahun sebelum mengirim ulang.");
		}
		const requiredKeys = getRequiredDocumentKeys(row.service, childOverFive) ?? [];
		if (!requiredKeys.length) throw new ApiError(409, "Layanan pada permohonan ini sudah tidak tersedia.");
		if (!requiredKeys.every((key) => row.documents[key])) throw new ApiError(400, "Lengkapi semua dokumen wajib sebelum mengirim ulang.");
		const updated = await pool.query(
			"UPDATE applications SET status = 'Menunggu', child_over_five = $2 WHERE id = $1 RETURNING *",
			[row.id, childOverFive],
		);
		const notification = user.email_notifications
			? await notifyStatusChange(user.email, row.id, row.service, "Menunggu")
			: { emailNotificationSent: false };
		return json(200, { application: mapApplication({ ...updated.rows[0], email_notification_sent: notification.emailNotificationSent }), ...notification });
	}

	if (segments[0] === "applications" && segments.length === 3 && segments[2] === "submit" && method === "POST") {
		const user = await requireUser(event, "applicant");
		const application = await pool.query(
			"SELECT * FROM applications WHERE id = $1 AND applicant_id = $2 AND status = 'Draft'",
			[segments[1], user.id],
		);
		const row = application.rows[0];
		if (!row) throw new ApiError(404, "Draft permohonan tidak ditemukan.");
		if (row.service === "KIA" && typeof row.child_over_five !== "boolean") {
			throw new ApiError(400, "Tentukan apakah anak berusia di atas 5 tahun sebelum mengirim permohonan.");
		}
		const requiredKeys = getRequiredDocumentKeys(row.service, row.child_over_five) ?? [];
		if (!requiredKeys.length) throw new ApiError(409, "Layanan pada permohonan ini sudah tidak tersedia.");
		if (!requiredKeys.every((key) => row.documents[key])) throw new ApiError(400, "Lengkapi semua dokumen wajib sebelum mengirim permohonan.");
		const updated = await pool.query(
			"UPDATE applications SET status = 'Menunggu' WHERE id = $1 RETURNING *",
			[row.id],
		);
		const notification = user.email_notifications
			? await notifyStatusChange(user.email, row.id, row.service, "Menunggu")
			: { emailNotificationSent: false };
		return json(200, { application: mapApplication({ ...updated.rows[0], email_notification_sent: notification.emailNotificationSent }), ...notification });
	}

	if (segments[0] === "applications" && segments.length === 2 && method === "DELETE") {
		const user = await requireUser(event, "applicant");
		const result = await pool.query(
			"DELETE FROM applications WHERE id = $1 AND applicant_id = $2 AND status = 'Draft' RETURNING id",
			[segments[1], user.id],
		);
		return result.rowCount ? json(200, { message: "Draft dibatalkan." }) : json(404, { message: "Draft tidak ditemukan." });
	}

	if (segments[0] === "applications" && segments.length === 3 && segments[2] === "email-documents" && method === "POST") {
		const user = await requireUser(event, "applicant");
		const application = await pool.query(
			"SELECT id, service, status, created_at FROM applications WHERE id = $1 AND applicant_id = $2 AND status <> 'Draft'",
			[segments[1], user.id],
		);
		const row = application.rows[0];
		if (!row) throw new ApiError(404, "Permohonan tidak ditemukan.");
		const docs = await pool.query(
			"SELECT file_name, content FROM application_documents WHERE application_id = $1 ORDER BY document_key",
			[row.id],
		);
		const receipt = Buffer.from(
			`Bukti permohonan ${row.id}\nLayanan: ${row.service}\nStatus: ${row.status}\nTanggal: ${new Date(row.created_at).toLocaleDateString("id-ID")}\n`,
			"utf8",
		);
		await sendEmail({
			to: user.email,
			subject: `Dokumen permohonan ${row.id}`,
			text: `Terlampir dokumen permohonan ${row.id} dan bukti pengajuan Anda.`,
			attachments: docs.rows.length
				? docs.rows.map((doc) => ({ filename: doc.file_name, content: doc.content }))
				: [{ filename: `Bukti-Pengajuan-${row.id}.txt`, content: receipt }],
		});
		return json(200, { message: `Dokumen berhasil dikirim ke ${user.email}.` });
	}

	if (segments[0] === "applications" && segments.length === 3 && segments[2] === "status" && method === "PATCH") {
		const user = await requireUser(event, "staff");
		const status = parseJson(event).status;
		if (!["Menunggu", "Kurang", "Lengkap", "Ditolak"].includes(String(status))) throw new ApiError(400, "Status permohonan tidak valid.");
		const updated = await pool.query(
			`UPDATE applications SET status = $1 WHERE id = $2 AND status <> 'Draft'
			 RETURNING id, service, status, applicant_id, applicant_email`,
			[status, segments[1]],
		);
		const row = updated.rows[0];
		if (!row) throw new ApiError(404, "Permohonan tidak ditemukan.");
		const applicant = await pool.query<{ email_notifications: boolean }>(
			"SELECT email_notifications FROM users WHERE id = $1",
			[row.applicant_id],
		);
		const notification = applicant.rows[0]?.email_notifications
			? await notifyStatusChange(row.applicant_email, row.id, row.service, String(status))
			: { emailNotificationSent: false };
		return json(200, { application: row, ...notification });
	}

	throw new ApiError(404, "Endpoint API tidak ditemukan.");
}

export const handler: Handler = async (event) => {
	try {
		await ensureSchema();
		return await handle(event);
	} catch (error) {
		if (error instanceof ApiError) return json(error.status, { message: error.message });
		const code = typeof error === "object" && error !== null && "code" in error && typeof error.code === "string"
			? error.code
			: "";
		if (code === "28P01" || code === "28000") {
			return json(503, { message: "Autentikasi PostgreSQL gagal. Periksa username dan password pada DATABASE_URL." });
		}
		if (code === "3D000") {
			return json(503, { message: "Database pada DATABASE_URL tidak ditemukan. Periksa kembali connection string." });
		}
		if (["ENOTFOUND", "ECONNREFUSED", "ETIMEDOUT", "ECONNRESET"].includes(code)) {
			return json(503, { message: "Database tidak dapat dijangkau. Periksa host dan koneksi pada DATABASE_URL." });
		}
		console.error("API request failed.", error);
		return json(500, { message: "Terjadi kesalahan pada server. Silakan coba kembali." });
	}
};
