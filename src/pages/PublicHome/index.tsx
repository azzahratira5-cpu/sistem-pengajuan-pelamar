import React, { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, getErrorMessage } from "../../data/api";

type PublicApplicationStatus = { id: string; service: string; status: string; createdAt: string };
export default function PublicHome() {
	const [applicationId, setApplicationId] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");
	const [result, setResult] = useState<PublicApplicationStatus | null>(null);

	async function checkStatus(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setResult(null);
		setMessage("");
		try {
			const query = new URLSearchParams({ id: applicationId.trim(), email: email.trim() });
			const response = await apiRequest<PublicApplicationStatus>(`/public/status?${query.toString()}`);
			setResult(response);
		} catch (error) {
			setMessage(getErrorMessage(error, "Status permohonan gagal diperiksa."));
		}
	}

	return (
		<main className="min-h-screen bg-[#F7F8FB] px-5 py-8 sm:px-8">
			<div className="mx-auto max-w-6xl">
				<header className="flex flex-wrap items-center justify-between gap-4">
					<Link to="/" className="flex items-center">
						<img
							src="/taliti-logo.jpeg"
							alt="TALITI — Telaah Administrasi Layanan Interaktif, Terukur, dan Integratif"
							className="h-14 w-auto object-contain"
						/>
					</Link>
					<nav className="flex flex-wrap items-center gap-3 text-sm font-bold">
						<Link to="/A01MasukPelamar" className="rounded-lg border border-[#DFE6F0] bg-white px-4 py-2.5 text-slate-700 hover:text-blue-600">Masuk Pelamar</Link>
						<Link to="/A06MasukPetugas" className="rounded-lg bg-blue-600 px-4 py-2.5 text-white hover:bg-blue-700">Masuk Petugas</Link>
					</nav>
				</header>

				<section className="grid gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
					<div>
						<p className="mb-3 text-xs font-bold tracking-widest text-blue-600">TELAAH ADMINISTRASI LAYANAN INTERAKTIF, TERUKUR, DAN INTEGRATIF</p>
						<p className="mb-4 text-sm font-semibold text-slate-600">Sistem Pemeriksaan Kelengkapan Persyaratan Pelayanan Administrasi Berbasis Checklist Digital</p>
						<h1 className="max-w-2xl text-4xl font-bold leading-tight text-[#102B60] sm:text-5xl">
							Pantau permohonan Anda, tanpa perlu masuk.
						</h1>
						<p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
							Cek perkembangan layanan dengan ID permohonan dan email yang terdaftar. Untuk mengajukan layanan, masuk atau buat akun Pelamar.
						</p>
						<Link to="/A01MasukPelamar" className="mt-7 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700">
							Mulai pengajuan
						</Link>
					</div>

					<section aria-labelledby="status-heading" className="rounded-2xl border border-[#DFE6F0] bg-white p-6 shadow-sm sm:p-8">
						<div className="mb-6">
							<p className="text-xs font-bold tracking-wider text-blue-600">CEK STATUS PERMOHONAN</p>
							<h2 id="status-heading" className="mt-2 text-2xl font-bold text-gray-900">Cari pengajuan</h2>
							<p className="mt-2 text-sm text-slate-500">Masukkan ID pengajuan dan email akun untuk menjaga privasi data.</p>
						</div>
						<form onSubmit={checkStatus} className="space-y-4">
							<label className="block text-sm font-semibold text-slate-700">
								ID permohonan
								<input required value={applicationId} onChange={(event) => setApplicationId(event.target.value)} placeholder="Contoh: KK-2026-123456-abc" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
							</label>
							<label className="block text-sm font-semibold text-slate-700">
								Email akun
								<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@email.com" className="mt-2 block w-full rounded-lg border border-[#DFE6F0] px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
							</label>
							<button type="submit" className="w-full rounded-lg bg-[#102B60] px-4 py-3 font-bold text-white hover:bg-blue-800">Cek status</button>
						</form>
						{message && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{message}</p>}
						{result && (
							<div role="status" className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-4">
								<p className="font-bold text-[#102B60]">{result.service}</p>
								<p className="mt-1 text-sm text-slate-600">ID: {result.id}</p>
								<p className="mt-3 text-sm text-slate-600">Status: <strong className="text-blue-700">{result.status}</strong></p>
								<p className="mt-1 text-xs text-slate-500">Dikirim {new Date(result.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p>
							</div>
						)}
						<p className="mt-5 text-xs leading-5 text-slate-500">Pengecekan dilindungi dengan kombinasi ID permohonan dan email akun.</p>
					</section>
				</section>

				<footer className="border-t border-[#DFE6F0] py-5 text-xs text-slate-500">
					Portal layanan permohonan • Untuk petugas, gunakan akses khusus Petugas.
				</footer>
			</div>
		</main>
	);
}
