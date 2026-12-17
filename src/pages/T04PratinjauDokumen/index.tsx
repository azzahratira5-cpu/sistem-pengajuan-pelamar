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

export default function T04PratinjauDokumen() {
	const location = useLocation();
	const navigate = useNavigate();
	const { applications, loading } = useApplicationData();
	const routeState = location.state as { applicationId?: unknown; documentKey?: unknown } | null;
	const applicationId = typeof routeState?.applicationId === "string" ? routeState.applicationId : "";
	const documentKey = isDocumentKey(routeState?.documentKey) ? routeState.documentKey : undefined;
	const selectedApplication = applications.find((application) => application.id === applicationId);
	const fileName = documentKey ? selectedApplication?.documents[documentKey] : undefined;
	const validDocument = Boolean(
		selectedApplication && documentKey && fileName
		&& isDocumentKeyForService(selectedApplication.service, documentKey),
	);
	const [documentUrl, setDocumentUrl] = useState("");
	const [previewError, setPreviewError] = useState("");
	const [loadingDocument, setLoadingDocument] = useState(false);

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
			</section>
		</main>
	);
}
