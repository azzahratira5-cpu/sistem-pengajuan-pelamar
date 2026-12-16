import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { STAFF_LOGIN_EMAILS, useAuth } from "../../auth/AuthContext";
import { getErrorMessage } from "../../data/api";

export default function A03LupaKataSandi() {
	const [searchParams] = useSearchParams();
	const role = searchParams.get("role") === "staff" ? "staff" : "applicant";
	const [email, setEmail] = useState<string>(role === "staff" ? STAFF_LOGIN_EMAILS[0] : "");
	const [error, setError] = useState("");
	const { requestPasswordResetOtp } = useAuth();
	const navigate = useNavigate();

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		try {
			await requestPasswordResetOtp(email.trim());
			navigate(`/A05AturUlangKataSandi?email=${encodeURIComponent(email.trim())}&role=${role}`);
		} catch (requestError) {
			setError(getErrorMessage(requestError, "Kode pemulihan gagal dikirim."));
		}
	}

	return (
		<AuthLayout
			eyebrow="PEMULIHAN AKUN"
			heading="Lupa kata sandi?"
			description="Kami akan mengirim kode OTP ke email terdaftar untuk memverifikasi permintaan Anda."
		>
			<form onSubmit={handleSubmit} className="space-y-5">
				<label className="block text-[13px] font-medium text-gray-900">
					Email terdaftar
					{role === "staff"
						? <select autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 block w-full rounded-lg border border-[#DFE6F0] bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
							{STAFF_LOGIN_EMAILS.map((staffEmail) => <option key={staffEmail} value={staffEmail}>{staffEmail}</option>)}
						</select>
						: <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@email.com" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />}
				</label>
				{error && <p role="alert" className="text-sm text-red-600">{error}</p>}
				<button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3.5 text-sm font-bold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300">
					Lanjutkan reset kata sandi
				</button>
			</form>
			<p className="mt-6 text-center text-sm">
				<Link to={role === "staff" ? "/A06MasukPetugas" : "/A01MasukPelamar"} className="font-bold text-blue-600 hover:underline">← Kembali ke halaman masuk</Link>
			</p>
		</AuthLayout>
	);
}
