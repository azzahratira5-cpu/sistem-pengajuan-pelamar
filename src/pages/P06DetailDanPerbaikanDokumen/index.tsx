import React, { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { getErrorMessage } from "../../data/api";
import { downloadApplicationDocument, resubmitApplication, uploadApplicationDocument, useApplicationData } from "../../data/applicationStore";
import { getRequiredDocumentKeys, isActiveService, type DocumentKey } from "../../data/applicationRequirements";

const documentLabels: Record<DocumentKey, string> = {
	ktp: "Buku Nikah / Kutipan Akta Perkawinan atau Kutipan Akta Perceraian",
	npwp: "KK asli orang tua/wali",
	domisili: "Surat Keterangan Pindah / Surat Keterangan Pindah Datang bagi penduduk yang pindah dalam Wilayah Negara Kesatuan Republik Indonesia",
	foto: "Untuk anak di atas 5 (lima) tahun harus melampirkan foto",
};

export default function P06DetailDanPerbaikanDokumen() {
	const location = useLocation();
	const { user } = useAuth();
	const { applications, loading } = useApplicationData();
	const applicationId = (location.state as { applicationId?: string } | null)?.applicationId;
	const application = applications.find((item) =>
		item.id === applicationId && (!user || item.applicantEmail === user.email),
	);
	const [files, setFiles] = useState<Partial<Record<DocumentKey, File>>>({});
	const [message, setMessage] = useState("");
	const [saving, setSaving] = useState(false);
	const [childOverFive, setChildOverFive] = useState<boolean | null>(null);
	useEffect(() => {
		if (childOverFive === null && typeof application?.childOverFive === "boolean") {
			setChildOverFive(application.childOverFive);
		}
	}, [application?.childOverFive, childOverFive]);

	if (loading) return <main className="p-8 text-center text-slate-600">Memuat permohonan...</main>;
	if (!application || application.status !== "Kurang" || !isActiveService(application.service)) {
		return <Navigate to="/P05RiwayatPengajuan" replace />;
	}

	const effectiveChildOverFive = childOverFive ?? application.childOverFive ?? null;
	const requiredKeys = getRequiredDocumentKeys(application.service, effectiveChildOverFive) ?? [];
	const hasPendingChanges = Object.keys(files).length > 0 || effectiveChildOverFive !== application.childOverFive;
	const chooseFile = (key: DocumentKey, file?: File) => {
		if (!file) return;
		if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type) || file.size > 2 * 1024 * 1024) {
			setMessage("Pilih dokumen PDF/JPG/PNG berukuran maksimal 2 MB.");
			return;
		}
		setFiles((current) => ({ ...current, [key]: file }));
		setMessage("");
	};

	const saveCorrections = async (resubmit = false) => {
		setSaving(true);
		setMessage("");
		try {
			for (const [key, file] of Object.entries(files) as Array<[DocumentKey, File]>) {
				await uploadApplicationDocument(application.id, key, file);
			}
			if (resubmit) {
				await resubmitApplication(application.id, effectiveChildOverFive);
				setFiles({});
				setMessage("Perbaikan berhasil dikirim. Status permohonan kembali menunggu pemeriksaan.");
			} else {
				setMessage("Dokumen perbaikan berhasil disimpan.");
			}
		} catch (error) {
			setMessage(getErrorMessage(error, "Dokumen perbaikan gagal disimpan."));
		} finally {
			setSaving(false);
		}
	};

	return (
		<main className="min-h-screen bg-[#F7F8FB] px-4 py-8 sm:px-8">
			<section className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
				<p className="text-xs text-slate-500">Pelamar / Riwayat pengajuan / Perbaikan</p>
				<h1 className="mt-3 text-2xl font-bold text-slate-900">Perbaiki dokumen pengajuan</h1>
				<p className="mt-2 text-sm text-slate-600">{application.id} · {application.service}</p>
				<p className="mt-4 rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
					Unggah ulang dokumen yang diminta petugas. Persyaratan hanya mengikuti layanan {application.service}.
				</p>
				{application.service === "KIA" && (
					<label className="mt-5 grid gap-2 text-sm font-semibold text-slate-700">
						Apakah anak berusia di atas 5 (lima) tahun?
						<select
							value={effectiveChildOverFive === null ? "" : String(effectiveChildOverFive)}
							onChange={(event) => setChildOverFive(event.target.value === "" ? null : event.target.value === "true")}
							className="rounded-lg border border-slate-300 bg-white p-3 text-sm font-normal"
						>
							<option value="">Pilih usia anak</option>
							<option value="true">Ya, di atas 5 tahun</option>
							<option value="false">Tidak, 5 tahun atau kurang</option>
						</select>
					</label>
				)}
				<ul className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200">
					{requiredKeys.map((key) => (
						<li key={key} className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
							<div className="min-w-0">
								<p className="text-sm font-semibold text-slate-800">{documentLabels[key]}</p>
								<p className="mt-1 truncate text-xs text-slate-500">
									{files[key]?.name ?? application.documents[key] ?? "Belum diunggah"}
								</p>
							</div>
							<div className="flex flex-wrap items-center gap-3">
								{application.documents[key] && (
									<button type="button" onClick={() => void downloadApplicationDocument(application.id, key, application.documents[key]!)} className="text-xs font-semibold text-blue-700 hover:underline">
										Lihat / Unduh
									</button>
								)}
								<label className="cursor-pointer rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700">
									Unggah ulang
									<input
										type="file"
										accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
										className="sr-only"
										onChange={(event) => chooseFile(key, event.target.files?.[0])}
									/>
								</label>
							</div>
						</li>
					))}
				</ul>
				{message && <p className="mt-4 text-sm text-blue-700" role="status">{message}</p>}
				<div className="mt-6 flex flex-wrap justify-between gap-3">
					<Link to="/P05RiwayatPengajuan" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Kembali ke riwayat</Link>
					<div className="flex gap-3">
						<button type="button" disabled={saving || Object.keys(files).length === 0} onClick={() => void saveCorrections()} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50">Simpan perubahan</button>
						<button type="button" disabled={saving || !hasPendingChanges || (application.service === "KIA" && effectiveChildOverFive === null)} onClick={() => void saveCorrections(true)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{saving ? "Mengirim..." : "Kirim ulang"}</button>
					</div>
				</div>
			</section>
		</main>
	);
}
