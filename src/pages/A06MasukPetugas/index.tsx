import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { STAFF_LOGIN_EMAILS, useAuth } from "../../auth/AuthContext";
import { getErrorMessage } from "../../data/api";

export default function A06MasukPetugas() {
	const [email, setEmail] = useState<string>(STAFF_LOGIN_EMAILS[0]);
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState("");
	const [otpRequested, setOtpRequested] = useState(false);
	const [otp, setOtp] = useState("");
	const { requestLoginOtp, verifyLoginOtp } = useAuth();
	const navigate = useNavigate();
	const location = useLocation();
	const message = (location.state as { message?: string } | null)?.message;

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError("");
		if (!otpRequested) {
			if (!email.trim() || !password) {
				setError("Masukkan email dan kata sandi.");
				return;
			}
			try {
				await requestLoginOtp(email, password, "staff");
				setOtpRequested(true);
			} catch (requestError) {
				setError(getErrorMessage(requestError, "Kode OTP gagal dikirim."));
			}
			return;
		}
		try {
			await verifyLoginOtp(email, "staff", otp);
		} catch (verificationError) {
			setError(getErrorMessage(verificationError, "Kode OTP salah atau kedaluwarsa."));
			return;
		}
		navigate("/T01DashboardPetugas");
	}

	async function resendOtp() {
		try {
			await requestLoginOtp(email, password, "staff");
			setOtp("");
			setError("");
		} catch (requestError) {
			setError(getErrorMessage(requestError, "Kode OTP gagal dikirim."));
		}
	}

	return (
		<AuthLayout
			kind="staff"
			eyebrow="PORTAL PETUGAS"
			heading="Masuk sebagai Petugas"
			description="Gunakan akun Petugas yang dibuat administrator untuk membuka ruang kerja."
		>
			{message && <p role="status" className="mb-4 text-sm text-green-700">{message}</p>}
			<form onSubmit={handleSubmit} className="space-y-5">
				{!otpRequested ? <>
				<label className="block text-[13px] font-medium text-gray-900">
					Email petugas
					<select autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 block w-full rounded-lg border border-[#DFE6F0] bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
						{STAFF_LOGIN_EMAILS.map((staffEmail) => <option key={staffEmail} value={staffEmail}>{staffEmail}</option>)}
					</select>
				</label>
				<label className="block text-[13px] font-medium text-gray-900">
					Kata sandi
					<span className="mt-2 flex rounded-lg border border-[#DFE6F0] focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
						<input type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Masukkan kata sandi" className="min-w-0 flex-1 rounded-l-lg px-4 py-3 text-sm font-normal outline-none" />
						<button type="button" onClick={() => setShowPassword((shown) => !shown)} className="px-4 text-xs font-semibold text-blue-600">{showPassword ? "Sembunyikan" : "Tampilkan"}</button>
					</span>
				</label>
				<div className="flex justify-end">
					<Link to="/A03LupaKataSandi?role=staff" className="text-xs font-bold text-blue-600 hover:underline">Lupa kata sandi?</Link>
				</div>
				</> : <>
					<p className="rounded-lg bg-blue-50 p-4 text-sm leading-6 text-[#102B60]">
						Kode verifikasi telah dikirim ke <strong>{email}</strong>. Masukkan kode 6 digit yang Anda terima.
					</p>
					<label className="block text-[13px] font-medium text-gray-900">
						Kode OTP (6 digit)
						<input type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Masukkan 6 digit kode" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 font-mono text-lg tracking-[0.3em] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
					</label>
					<div className="flex justify-between text-xs">
						<button type="button" onClick={resendOtp} className="font-bold text-blue-600 hover:underline">Kirim ulang kode</button>
						<button type="button" onClick={() => { setOtpRequested(false); setOtp(""); setError(""); }} className="text-slate-500 hover:text-blue-600">Ubah kredensial</button>
					</div>
				</>}
				{error && <p role="alert" className="text-sm text-red-600">{error}</p>}
				<button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3.5 text-sm font-bold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300">
					{otpRequested ? "Verifikasi dan masuk" : "Lanjutkan"}
				</button>
			</form>
			<p className="mt-6 text-sm text-slate-500">Kode hanya berlaku selama 5 menit dan tidak boleh dibagikan.</p>
		</AuthLayout>
	);
}
