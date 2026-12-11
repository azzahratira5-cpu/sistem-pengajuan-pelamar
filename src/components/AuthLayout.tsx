import React from "react";
import type { PropsWithChildren } from "react";
import { Link } from "react-router-dom";

type AuthLayoutProps = PropsWithChildren<{
	eyebrow: string;
	heading: string;
	description: string;
	kind?: "applicant" | "staff";
}>;

export default function AuthLayout({
	eyebrow,
	heading,
	description,
	kind = "applicant",
	children,
}: AuthLayoutProps) {
	const staff = kind === "staff";

	return (
		<main className="min-h-screen bg-[#F7F8FB] lg:flex">
			<aside className={`${staff ? "bg-[#17243D]" : "bg-[#102B60]"} px-8 py-10 text-white sm:px-14 lg:flex lg:min-h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:px-14 lg:py-12`}>
				<Link to="/" className="block w-fit rounded-lg bg-white p-2">
					<img
						src="/taliti-logo.jpeg"
						alt="TALITI — Telaah Administrasi Layanan Interaktif, Terukur, dan Integratif"
						className="block w-[210px] max-w-full"
					/>
				</Link>
				<div className="my-12 max-w-xl lg:my-0">
					<p className={`mb-5 text-xs font-bold tracking-wider ${staff ? "text-[#F4B51C]" : "text-[#A8C5FF]"}`}>
						{staff ? "RUANG KERJA PETUGAS" : "LAYANAN DIGITAL TERPADU"}
					</p>
					<h1 className="mb-6 text-4xl font-bold leading-tight">
						{staff ? "Verifikasi lebih terarah. Pelayanan lebih baik." : "Dokumen lengkap. Pengajuan lebih mudah."}
					</h1>
					<p className="mb-8 max-w-md text-[17px] leading-relaxed text-[#CDDAF3]">
						{staff
							? "Periksa persyaratan, berikan catatan yang jelas, dan pantau seluruh pengajuan."
							: "Ajukan layanan, lengkapi persyaratan, lalu pantau perkembangannya secara transparan."}
					</p>
					<div className={`rounded-2xl p-7 ${staff ? "bg-[#223350]" : "bg-[#1B3970]"}`}>
						<p className="mb-5 font-bold">{staff ? "Alur verifikasi" : "Tiga langkah sederhana"}</p>
						<ol className="space-y-4 text-sm text-[#E2EBFC]">
							<li>01 &nbsp; {staff ? "Buka antrean pengajuan" : "Pilih layanan yang dibutuhkan"}</li>
							<li>02 &nbsp; {staff ? "Periksa dokumen dan beri catatan" : "Lengkapi checklist dokumen"}</li>
							<li>03 &nbsp; {staff ? "Simpan hasil pemeriksaan" : "Kirim dan pantau status"}</li>
						</ol>
					</div>
				</div>
				<p className="text-[13px] text-[#B7CAE9]">Portal layanan digital • Aman • Transparan</p>
			</aside>

			<section className="flex flex-1 items-start justify-center bg-white px-6 py-10 sm:px-12 lg:items-center lg:px-16 lg:py-14">
				<div className="w-full max-w-lg">
					<p className="mb-2 text-xs font-bold tracking-wider text-blue-600">{eyebrow}</p>
					<h2 className="mb-2 text-3xl font-bold text-gray-900">{heading}</h2>
					<p className="mb-8 text-sm text-slate-500">{description}</p>
					{children}
					<p className="mt-8 text-center text-xs text-slate-500">
						Akun dan permohonan dikelola melalui backend TALITI.
					</p>
				</div>
			</section>
		</main>
	);
}
