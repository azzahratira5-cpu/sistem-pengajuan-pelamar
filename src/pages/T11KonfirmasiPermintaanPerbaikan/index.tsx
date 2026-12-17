import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { getErrorMessage, reportApiError } from "../../data/api";
import { updateApplicationStatus, useApplicationData } from "../../data/applicationStore";
import type { DocumentKey } from "../../data/applicationStore";
import { isDocumentKeyForService } from "../../data/applicationRequirements";

function isDocumentKey(value: unknown): value is DocumentKey {
	return value === "ktp" || value === "npwp" || value === "domisili" || value === "foto";
}

export default function T11KonfirmasiPermintaanPerbaikan() {
	const navigate = useNavigate();
	const location = useLocation();
	const { applications, loading } = useApplicationData();
	const routeState = location.state as {
		applicationId?: unknown;
		documentKey?: unknown;
		reviewStatus?: unknown;
		correctionNote?: unknown;
	} | null;
	const applicationId = typeof routeState?.applicationId === "string" ? routeState.applicationId : "";
	const documentKey = isDocumentKey(routeState?.documentKey) ? routeState.documentKey : undefined;
	const reviewStatus = routeState?.reviewStatus;
	const correctionNote = typeof routeState?.correctionNote === "string" ? routeState.correctionNote.trim() : "";
	const application = applications.find((item) => item.id === applicationId);
	const fileName = documentKey ? application?.documents[documentKey] : undefined;
	const validCorrection = Boolean(
		application && documentKey && fileName
		&& isDocumentKeyForService(application.service, documentKey)
		&& reviewStatus === "Perlu diperbaiki"
		&& correctionNote,
	);
	const [error, setError] = useState("");
	const [saving, setSaving] = useState(false);

	async function requestCorrection() {
		if (!applicationId || !validCorrection) {
			setError("Catatan perbaikan belum lengkap. Kembali ke pratinjau dokumen.");
			return;
		}
		setSaving(true);
		try {
			const response = await updateApplicationStatus(applicationId, "Kurang");
			if (response.emailNotificationError) reportApiError(new Error(response.emailNotificationError));
			navigate("/T01DashboardPetugas");
		} catch (requestError) {
			setError(getErrorMessage(requestError, "Status permohonan gagal diperbarui."));
		} finally {
			setSaving(false);
		}
	}

	if (loading) return <main className="p-8 text-center text-slate-600">Memuat permohonan...</main>;
	if (!application) return <Navigate to="/T02AntreanPengajuan" replace />;
	if (!validCorrection || !documentKey || !fileName) {
		return <Navigate to="/T03VerifikasiDokumen" state={{ applicationId }} replace />;
	}

	const documentLabels: Record<DocumentKey, string> = {
		ktp: application.service === "KIA"
			? "Fotokopi Kutipan Akta Kelahiran"
			: "Buku Nikah / Kutipan Akta Perkawinan atau Kutipan Akta Perceraian",
		npwp: "KK asli orang tua/wali",
		domisili: application.service === "KIA"
			? "KTP asli kedua orang tua/wali"
			: "Surat Keterangan Pindah / Surat Keterangan Pindah Datang bagi penduduk yang pindah dalam Wilayah Negara Kesatuan Republik Indonesia",
		foto: "Untuk anak di atas 5 (lima) tahun harus melampirkan foto",
	};

	return (
		<main className="flex min-h-screen items-center justify-center bg-slate-900 p-4">
			<section className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl sm:p-8">
				<h1 className="text-2xl font-bold text-gray-900">Kirim permintaan perbaikan?</h1>
				<p className="mt-4 text-sm font-bold text-slate-600">
					{application.id} · {application.applicantName}
				</p>
				<p className="mt-3 text-sm text-slate-500">
					Pelamar akan menerima notifikasi dan dapat mengunggah ulang berkas terkait.
				</p>
				<div className="mt-5 rounded-lg border border-orange-200 bg-orange-50 p-4">
					<p className="text-sm font-bold text-orange-900">
						{documentLabels[documentKey]} · Perlu diperbaiki
					</p>
					<p className="mt-2 text-sm text-orange-900">{correctionNote}</p>
					<p className="mt-2 text-xs text-orange-800">{fileName}</p>
				</div>
				<p className="mt-4 text-xs text-slate-500">
					Dokumen yang telah dinyatakan lengkap tidak perlu diunggah ulang.
				</p>
				<div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
					<button
						type="button"
						onClick={() => navigate("/T04PratinjauDokumen", {
							state: { applicationId, documentKey, reviewStatus, correctionNote },
						})}
						className="rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700"
					>
						Kembali mengedit catatan
					</button>
					<button
						type="button"
						disabled={saving}
						onClick={() => void requestCorrection()}
						className="flex-1 rounded-md bg-blue-600 px-4 py-3 text-sm font-bold text-white disabled:opacity-50"
					>
						{saving ? "Mengirim..." : "Kirim permintaan perbaikan"}
					</button>
				</div>
				{error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
			</section>
		</main>
	);
}
