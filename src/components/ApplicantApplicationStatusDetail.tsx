import React, { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { downloadApplicationDocument, useApplicationData } from "../data/applicationStore";
import { getRequiredDocumentKeys, isActiveService, type DocumentKey } from "../data/applicationRequirements";
import type { ApplicationStatus } from "../data/applicationStore";

type Props = {
	status: Extract<ApplicationStatus, "Menunggu" | "Lengkap" | "Ditolak">;
};

const documentLabels: Record<DocumentKey, string> = {
	ktp: "Buku Nikah / Kutipan Akta Perkawinan atau Kutipan Akta Perceraian",
	npwp: "KK asli orang tua/wali",
	domisili: "Surat Keterangan Pindah / Surat Keterangan Pindah Datang bagi penduduk yang pindah dalam Wilayah Negara Kesatuan Republik Indonesia",
	foto: "Untuk anak di atas 5 (lima) tahun harus melampirkan foto",
};

export default function ApplicantApplicationStatusDetail({ status }: Props) {
	const location = useLocation();
	const { user } = useAuth();
	const { applications, loading } = useApplicationData();
	const [message, setMessage] = useState("");
	const applicationId = (location.state as { applicationId?: string } | null)?.applicationId;
	const application = applications.find((item) =>
		item.id === applicationId && (!user || item.applicantEmail === user.email),
	);

	if (loading) return <main className="p-8 text-center text-slate-600">Memuat permohonan...</main>;
	if (!application || application.status !== status || !isActiveService(application.service)) {
		return <Navigate to="/P05RiwayatPengajuan" replace />;
	}

	const activeApplication = application;
	const requiredKeys = getRequiredDocumentKeys(activeApplication.service, activeApplication.childOverFive ?? null) ?? [];
	const uploadedCount = requiredKeys.filter((key) => Boolean(activeApplication.documents[key])).length;
	const title = status === "Menunggu"
		? "Menunggu pemeriksaan"
		: status === "Lengkap"
			? "Pengajuan lengkap"
			: "Pengajuan ditolak";

	async function downloadDocument(key: DocumentKey) {
		const fileName = activeApplication.documents[key];
		if (!fileName) return;
		try {
			await downloadApplicationDocument(activeApplication.id, key, fileName);
		} catch (error) {
			setMessage(error instanceof Error ? error.message : "Dokumen gagal diunduh.");
		}
	}

	return (
		<main className="min-h-screen bg-[#F7F8FB] px-4 py-8 sm:px-8">
			<section className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
				<p className="text-xs text-slate-500">Pelamar / Riwayat pengajuan / Detail</p>
				<h1 className="mt-3 text-2xl font-bold text-slate-900">{title}</h1>
				<p className="mt-2 text-sm text-slate-600">
					{activeApplication.id} · {activeApplication.service} · Diajukan {new Date(activeApplication.createdAt).toLocaleDateString("id-ID")}
				</p>
				<div className={`mt-6 rounded-lg p-4 ${status === "Menunggu" ? "bg-amber-50 text-amber-900" : status === "Lengkap" ? "bg-green-50 text-green-900" : "bg-red-50 text-red-900"}`}>
					<p className="font-semibold">
						{status === "Menunggu"
							? "Pengajuan Anda sudah diterima dan menunggu pemeriksaan."
							: status === "Lengkap"
								? "Seluruh dokumen wajib telah lengkap."
								: "Pengajuan ini ditolak. Silakan hubungi petugas untuk informasi lebih lanjut."}
					</p>
				</div>
				<section className="mt-6">
					<div className="mb-3 flex flex-wrap items-center justify-between gap-2">
						<h2 className="font-bold text-slate-900">Dokumen pengajuan</h2>
						<span className="text-sm text-slate-600">{uploadedCount}/{requiredKeys.length} dokumen diunggah</span>
					</div>
					<ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
						{requiredKeys.map((key) => (
							<li key={key} className="flex flex-wrap items-center justify-between gap-3 p-4">
								<div>
									<p className="text-sm font-medium text-slate-800">
										{key === "ktp" && activeApplication.service === "KIA" ? "Fotokopi Kutipan Akta Kelahiran" : documentLabels[key]}
									</p>
									<p className="mt-1 text-xs text-slate-500">{activeApplication.documents[key] ?? "Belum diunggah"}</p>
								</div>
								{activeApplication.documents[key] && (
									<button type="button" onClick={() => void downloadDocument(key)} className="text-sm font-semibold text-blue-700 hover:underline">
										Lihat / Unduh
									</button>
								)}
							</li>
						))}
					</ul>
				</section>
				{message && <p className="mt-4 text-sm text-red-700" role="status">{message}</p>}
				<Link to="/P05RiwayatPengajuan" className="mt-6 inline-flex rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
					Kembali ke riwayat
				</Link>
			</section>
		</main>
	);
}
