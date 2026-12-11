import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { useAuth } from "../../auth/AuthContext";
import { getErrorMessage } from "../../data/api";

export default function A02DaftarPelamar() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [password, setPassword] = useState("");
	const [confirmation, setConfirmation] = useState("");
	const [accepted, setAccepted] = useState(false);
	const [error, setError] = useState("");
	const { register } = useAuth();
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
		if (!accepted) {
			setError("Setujui ketentuan untuk melanjutkan.");
			return;
		}
		try {
			await register(name, email, password, phone);
		} catch (registrationError) {
			setError(getErrorMessage(registrationError, "Pendaftaran gagal. Silakan coba kembali."));
			return;
		}
		navigate("/A01MasukPelamar", {
			state: { message: "Akun berhasil dibuat. Masuk dengan email dan kata sandi untuk menerima kode OTP." },
		});
	}

	return (
		<AuthLayout
			eyebrow="PORTAL PELAMAR"
			heading="Buat akun Pelamar"
			description="Satu akun untuk seluruh pengajuan layanan Anda."
		>
			<form onSubmit={handleSubmit} className="space-y-4">
				<label className="block text-[13px] font-medium text-gray-900">
					Nama lengkap
					<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Sesuai identitas resmi" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
				</label>
				<label className="block text-[13px] font-medium text-gray-900">
					Email
					<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@email.com" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
				</label>
				<label className="block text-[13px] font-medium text-gray-900">
					Nomor telepon
					<input type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="08xxxxxxxxxx" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
				</label>
				<label className="block text-[13px] font-medium text-gray-900">
					Kata sandi
					<input type="password" autoComplete="new-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimal 8 karakter" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
					<span className="mt-1 block text-xs text-slate-500">Gunakan huruf besar, huruf kecil, dan angka.</span>
				</label>
				<label className="block text-[13px] font-medium text-gray-900">
					Konfirmasi kata sandi
					<input type="password" autoComplete="new-password" required value={confirmation} onChange={(event) => setConfirmation(event.target.value)} placeholder="Ulangi kata sandi" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
				</label>
				<label className="flex items-start gap-2 text-xs text-slate-600">
					<input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} className="mt-0.5 accent-blue-600" />
					Saya menyetujui Ketentuan Layanan dan Kebijakan Privasi.
				</label>
				{error && <p role="alert" className="text-sm text-red-600">{error}</p>}
				<button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3.5 text-sm font-bold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300">
					Daftar sebagai Pelamar
				</button>
			</form>
			<p className="mt-6 text-center text-sm text-slate-500">
				Sudah memiliki akun? <Link to="/A01MasukPelamar" className="font-bold text-blue-600 hover:underline">Masuk</Link>
			</p>
		</AuthLayout>
	);
}
