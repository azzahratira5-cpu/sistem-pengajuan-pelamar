import { useCallback, useEffect, useState } from "react";
import { ApiError, apiRequest, reportApiError } from "./api";
import type { DocumentKey } from "./applicationRequirements";

export type ApplicationStatus = "Draft" | "Menunggu" | "Kurang" | "Lengkap" | "Ditolak";
export type { DocumentKey } from "./applicationRequirements";

export type Application = {
	id: string;
	applicantEmail: string;
	applicantName: string;
	phone: string;
	service: string;
	childOverFive?: boolean | null;
	status: ApplicationStatus;
	createdAt: string;
	documents: Partial<Record<DocumentKey, string>>;
	emailNotificationSent?: boolean;
};

const CHANGE_EVENT = "portal-pelamar-applications-change";

export function notifyApplicationsChanged() {
	window.dispatchEvent(new Event(CHANGE_EVENT));
}

export async function saveApplicationDraft(
	details: Pick<Application, "phone" | "service"> & { childOverFive?: boolean | null },
	documents: Partial<Record<DocumentKey, { name: string; file?: File }>>,
) {
	const draftResponse = await apiRequest<{ application: Application }>("/applications/draft", {
		method: "PUT",
		body: JSON.stringify(details),
	});
	const draft = draftResponse.application;
	for (const [key, document] of Object.entries(documents) as Array<[DocumentKey, { name: string; file?: File }]>) {
		if (!document.file) continue;
		await apiRequest(`/applications/${encodeURIComponent(draft.id)}/documents/${key}`, {
			method: "PUT",
			headers: {
				"content-type": document.file.type,
				"x-file-name": encodeURIComponent(document.file.name),
			},
			body: document.file,
		});
	}
	return draft;
}

export async function submitApplication(
	details: Pick<Application, "phone" | "service"> & { childOverFive?: boolean | null },
	documents: Partial<Record<DocumentKey, { name: string; file?: File }>>,
) {
	const draft = await saveApplicationDraft(details, documents);
	const response = await apiRequest<{ application: Application }>("/applications/" + encodeURIComponent(draft.id) + "/submit", {
		method: "POST",
	});
	notifyApplicationsChanged();
	return response.application;
}

export async function emailApplicationDocuments(applicationId: string) {
	return apiRequest<{ message: string }>(`/applications/${encodeURIComponent(applicationId)}/email-documents`, {
		method: "POST",
	});
}

export async function uploadApplicationDocument(applicationId: string, key: DocumentKey, file: File) {
	return apiRequest<{ document: { key: DocumentKey; name: string } }>(
		`/applications/${encodeURIComponent(applicationId)}/documents/${key}`,
		{
			method: "PUT",
			headers: {
				"content-type": file.type,
				"x-file-name": encodeURIComponent(file.name),
			},
			body: file,
		},
	);
}

export async function fetchApplicationDocument(applicationId: string, key: DocumentKey) {
	const response = await fetch(
		`/api/applications/${encodeURIComponent(applicationId)}/documents/${key}`,
		{ credentials: "same-origin" },
	);
	if (!response.ok) {
		const payload: unknown = await response.json();
		const message = typeof payload === "object" && payload !== null && "message" in payload && typeof payload.message === "string"
			? payload.message
			: "Dokumen gagal diunduh.";
		throw new ApiError(message, response.status);
	}
	return response.blob();
}

export async function downloadApplicationDocument(applicationId: string, key: DocumentKey, fileName: string) {
	const url = URL.createObjectURL(await fetchApplicationDocument(applicationId, key));
	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.download = fileName;
	document.body.appendChild(anchor);
	anchor.click();
	anchor.remove();
	window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

export async function resubmitApplication(applicationId: string, childOverFive?: boolean | null) {
	const response = await apiRequest<{ application: Application }>(
		`/applications/${encodeURIComponent(applicationId)}/resubmit`,
		{ method: "POST", body: JSON.stringify({ childOverFive }) },
	);
	notifyApplicationsChanged();
	return response.application;
}

export async function updateApplicationStatus(applicationId: string, status: ApplicationStatus) {
	const response = await apiRequest<{ application: Application; emailNotificationSent: boolean; emailNotificationError?: string }>(
		`/applications/${encodeURIComponent(applicationId)}/status`,
		{ method: "PATCH", body: JSON.stringify({ status }) },
	);
	notifyApplicationsChanged();
	return response;
}

export function useApplicationData() {
	const [applications, setApplications] = useState<Application[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const refresh = useCallback(async () => {
		try {
			const response = await apiRequest<{ applications: Application[] }>("/applications");
			setApplications(response.applications);
			setError("");
		} catch (requestError) {
			setError(requestError instanceof Error ? requestError.message : "Permohonan gagal dimuat.");
			reportApiError(requestError);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		void refresh();
		window.addEventListener(CHANGE_EVENT, refresh);
		return () => window.removeEventListener(CHANGE_EVENT, refresh);
	}, [refresh]);

	return { applications, loading, error, refresh };
}

export function useLiveApplicationData(intervalMs = 30_000) {
	const data = useApplicationData();

	useEffect(() => {
		const refreshWhenVisible = () => {
			if (document.visibilityState === "visible") void data.refresh();
		};
		const interval = window.setInterval(refreshWhenVisible, intervalMs);
		window.addEventListener("focus", refreshWhenVisible);
		document.addEventListener("visibilitychange", refreshWhenVisible);
		return () => {
			window.clearInterval(interval);
			window.removeEventListener("focus", refreshWhenVisible);
			document.removeEventListener("visibilitychange", refreshWhenVisible);
		};
	}, [data.refresh, intervalMs]);

	return data;
}

export function useApplications() {
	return useApplicationData().applications;
}
