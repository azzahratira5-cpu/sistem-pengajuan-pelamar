import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { reportApiError } from "../../data/api";
import {
	downloadApplicationDocument,
	fetchApplicationDocument,
	useApplicationData,
} from "../../data/applicationStore";
import type { DocumentKey } from "../../data/applicationStore";
import { isDocumentKeyForService } from "../../data/applicationRequirements";

function isDocumentKey(value: unknown): value is DocumentKey {
	return value === "ktp" || value === "npwp" || value === "domisili" || value === "foto";
}

type DocumentReviewStatus = "Lengkap" | "Perlu diperbaiki";

export default function T04PratinjauDokumen() {
	const location = useLocation();
	const navigate = useNavigate();
	const { applications, loading } = useApplicationData();
	const routeState = location.state as {
		applicationId?: unknown;
		documentKey?: unknown;
		reviewStatus?: unknown;
		correctionNote?: unknown;
	} | null;
	const applicationId = typeof routeState?.applicationId === "string" ? routeState.applicationId : "";
	const documentKey = isDocumentKey(routeState?.documentKey) ? routeState.documentKey : undefined;
	const initialReviewStatus: DocumentReviewStatus = routeState?.reviewStatus === "Lengkap" ? "Lengkap" : "Perlu diperbaiki";
	const initialCorrectionNote = typeof routeState?.correctionNote === "string" ? routeState.correctionNote : "";
	const selectedApplication = applications.find((application) => application.id === applicationId);
	const fileName = documentKey ? selectedApplication?.documents[documentKey] : undefined;
	const validDocument = Boolean(
		selectedApplication && documentKey && fileName
		&& isDocumentKeyForService(selectedApplication.service, documentKey),
	);
	const [documentUrl, setDocumentUrl] = useState("");
	const [previewError, setPreviewError] = useState("");
	const [loadingDocument, setLoadingDocument] = useState(false);
	const [reviewStatus, setReviewStatus] = useState<DocumentReviewStatus>(initialReviewStatus);
	const [correctionNote, setCorrectionNote] = useState(initialCorrectionNote);

	useEffect(() => {
		if (!validDocument || !selectedApplication || !documentKey) return;
		let active = true;
		let objectUrl = "";
		setLoadingDocument(true);
		setPreviewError("");
		void fetchApplicationDocument(selectedApplication.id, documentKey)
			.then((document) => {
				if (!active) return;
				objectUrl = URL.createObjectURL(document);
				setDocumentUrl(objectUrl);
			})
			.catch((error: unknown) => {
				if (!active) return;
				setPreviewError(error instanceof Error ? error.message : "Dokumen gagal dimuat.");
				reportApiError(error);
			})
			.finally(() => {
				if (active) setLoadingDocument(false);
			});
		return () => {
			active = false;
			if (objectUrl) URL.revokeObjectURL(objectUrl);
			setDocumentUrl("");
		};
	}, [documentKey, selectedApplication, validDocument]);

	if (loading) return <main className="p-8 text-center text-slate-600">Memuat permohonan...</main>;
	if (!selectedApplication || !validDocument || !documentKey || !fileName) {
		return <Navigate to="/T02AntreanPengajuan" replace />;
	}

	const isPdf = fileName.toLowerCase().endsWith(".pdf");
	const isImage = /\.(png|jpe?g|gif|webp)$/i.test(fileName);
	const returnToVerification = () => navigate("/T03VerifikasiDokumen", {
		state: { applicationId: selectedApplication.id },
	});

	return (
		<main className="min-h-screen bg-slate-50 p-4 sm:p-8">
			<section className="mx-auto flex max-w-6xl flex-col gap-5">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<div>
						<p className="text-sm text-slate-500">
							{selectedApplication.applicantName} · {selectedApplication.service} · {selectedApplication.id}
						</p>
						<h1 className="mt-1 text-2xl font-bold text-[#102B60]">Pratinjau dokumen</h1>
						<p className="mt-1 text-sm text-slate-600">{fileName}</p>
					</div>
					<div className="flex flex-wrap gap-3">
						<button
							type="button"
							onClick={returnToVerification}
							className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700"
						>
							Kembali ke pemeriksaan
						</button>
						<button
							type="button"
							onClick={() => void downloadApplicationDocument(selectedApplication.id, documentKey, fileName).catch(reportApiError)}
							className="rounded-md bg-blue-600 px-4 py-2 text-sm font-bold text-white"
						>
							Unduh dokumen
						</button>
					</div>
				</div>
				<div className="flex min-h-[65vh] items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-3">
					{loadingDocument && <p className="text-sm text-slate-500">Memuat pratinjau...</p>}
					{previewError && <p role="alert" className="text-sm text-red-700">{previewError}</p>}
					{!loadingDocument && !previewError && documentUrl && isPdf && (
						<iframe title={`Pratinjau ${fileName}`} src={documentUrl} className="h-[65vh] w-full" />
					)}
					{!loadingDocument && !previewError && documentUrl && isImage && (
						<img src={documentUrl} alt={`Pratinjau ${fileName}`} className="max-h-[65vh] max-w-full object-contain" />
					)}
					{!loadingDocument && !previewError && documentUrl && !isPdf && !isImage && (
						<p className="text-center text-sm text-slate-600">
							Tipe berkas ini tidak dapat ditampilkan di pratinjau. Silakan unduh dokumen untuk membukanya.
						</p>
					)}
				</div>
				<section className="rounded-lg border border-slate-200 bg-white p-5">
					<h2 className="text-lg font-bold text-[#102B60]">Hasil pemeriksaan dokumen</h2>
					<div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_2fr]">
						<label className="flex flex-col gap-2 text-sm font-medium text-slate-700" htmlFor="document-review-status">
							Status dokumen
							<select
								id="document-review-status"
								value={reviewStatus}
								onChange={(event) => {
									if (event.target.value === "Lengkap" || event.target.value === "Perlu diperbaiki") {
										setReviewStatus(event.target.value);
									}
								}}
								className="rounded-md border border-slate-300 bg-white px-3 py-2"
							>
								<option value="Lengkap">Lengkap</option>
								<option value="Perlu diperbaiki">Perlu diperbaiki</option>
							</select>
						</label>
						<label className="flex flex-col gap-2 text-sm font-medium text-slate-700" htmlFor="correction-note">
							Catatan untuk pelamar
							<textarea
								id="correction-note"
								value={correctionNote}
								onChange={(event) => setCorrectionNote(event.target.value)}
								disabled={reviewStatus !== "Perlu diperbaiki"}
								placeholder="Jelaskan bagian dokumen yang perlu diperbaiki."
								rows={4}
								className="resize-y rounded-md border border-slate-300 px-3 py-2 disabled:bg-slate-100 disabled:text-slate-400"
							/>
						</label>
					</div>
					<div className="mt-4 flex flex-wrap items-center justify-between gap-3">
						<p className="text-xs text-slate-500">
							{reviewStatus === "Perlu diperbaiki"
								? "Catatan wajib diisi sebelum permintaan perbaikan dikirim."
								: "Status Lengkap tidak mengirim permintaan perbaikan. Kembali ke pemeriksaan untuk melanjutkan."}
						</p>
						{reviewStatus === "Perlu diperbaiki" && (
							<button
								type="button"
								disabled={!correctionNote.trim()}
								onClick={() => navigate("/T11KonfirmasiPermintaanPerbaikan", {
									state: {
										applicationId: selectedApplication.id,
										documentKey,
										reviewStatus,
										correctionNote: correctionNote.trim(),
									},
								})}
								className="rounded-md bg-blue-600 px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
							>
								Lanjutkan ke konfirmasi
							</button>
						)}
					</div>
				</section>
			</section>
		</main>
	);
}
