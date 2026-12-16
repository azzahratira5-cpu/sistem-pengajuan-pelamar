import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { STAFF_LOGIN_EMAILS, useAuth } from "../../auth/AuthContext";
import { getErrorMessage } from "../../data/api";

export default function A05AturUlangKataSandi() {
	const [searchParams] = useSearchParams();
	const requestedRole = searchParams.get("role") === "staff" ? "staff" : "applicant";
	const requestedEmail = searchParams.get("email")?.trim().toLowerCase();
	const staffEmail = STAFF_LOGIN_EMAILS.find((allowedEmail) => allowedEmail === requestedEmail) ?? STAFF_LOGIN_EMAILS[0];
	const [email, setEmail] = useState(requestedRole === "staff" ? staffEmail : searchParams.get("email") ?? "");
	const [password, setPassword] = useState("");
	const [confirmation, setConfirmation] = useState("");
	const [code, setCode] = useState("");
	const [error, setError] = useState("");
	const { resetPassword } = useAuth();
	const navigate = useNavigate();

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
			setError("Kata sandi harus minimal 8 karakter dan memuat huruf besar, huruf kecil, serta angka.");
			return;
		}
		if (password !== confirmation) {
			setError("Konfirmasi kata sandi belum cocok.");
			return;
		}
		try {
			const role = await resetPassword(email, code, password);
			navigate(role === "staff" ? "/A06MasukPetugas" : "/A01MasukPelamar", {
				state: { message: "Kata sandi berhasil diubah. Silakan masuk kembali." },
			});
		} catch (resetError) {
			setError(getErrorMessage(resetError, "Kode salah atau kedaluwarsa. Periksa kembali."));
			return;
		}
	}

	return (
		<AuthLayout
			eyebrow="PEMULIHAN AKUN"
			heading="Atur ulang kata sandi"
			description="Verifikasi kode dari email Anda, lalu buat kata sandi yang baru."
		>
			<form onSubmit={handleSubmit} className="space-y-5">
				<label className="block text-[13px] font-medium text-gray-900">
					Email akun
					<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} readOnly={requestedRole === "staff"} placeholder="nama@email.com" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] bg-slate-50 px-4 py-3 text-sm outline-none" />
				</label>
				<label className="block text-[13px] font-medium text-gray-900">
					Kode OTP
					<input type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Masukkan 6 digit kode" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 font-mono text-lg tracking-[0.3em] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
				</label>
				<label className="block text-[13px] font-medium text-gray-900">
					Kata sandi baru
					<input type="password" autoComplete="new-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimal 8 karakter" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
				</label>
				<label className="block text-[13px] font-medium text-gray-900">
					Konfirmasi kata sandi baru
					<input type="password" autoComplete="new-password" required value={confirmation} onChange={(event) => setConfirmation(event.target.value)} placeholder="Ulangi kata sandi" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
				</label>
				{error && <p role="alert" className="text-sm text-red-600">{error}</p>}
				<button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3.5 text-sm font-bold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300">
					Simpan kata sandi baru
				</button>
			</form>
			<p className="mt-6 text-center text-sm">
				<Link to={requestedRole === "staff" ? "/A06MasukPetugas" : "/A01MasukPelamar"} className="font-bold text-blue-600 hover:underline">Kembali ke halaman masuk</Link>
			</p>
		</AuthLayout>
	);
}
