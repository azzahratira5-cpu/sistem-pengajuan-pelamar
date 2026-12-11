export class ApiError extends Error {
	constructor(message: string, public readonly status: number) {
		super(message);
	}
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
	const headers = new Headers(options.headers);
	if (typeof options.body === "string" && !headers.has("content-type")) {
		headers.set("content-type", "application/json");
	}
	const response = await fetch(`/api${path}`, {
		...options,
		headers,
		credentials: "same-origin",
	});
	const contentType = response.headers.get("content-type") ?? "";
	if (!contentType.toLowerCase().includes("application/json")) {
		throw new ApiError(
			response.ok
				? "Backend API tidak aktif. Jalankan aplikasi dengan `npm run dev` agar Netlify Functions tersedia."
				: "Backend mengembalikan respons yang tidak dapat dibaca.",
			response.ok ? 502 : response.status,
		);
	}
	const payload: unknown = await response.json();
	if (!response.ok) {
		const message = typeof payload === "object" && payload !== null && "message" in payload && typeof payload.message === "string"
			? payload.message
			: "Permintaan ke server gagal.";
		throw new ApiError(message, response.status);
	}
	return payload as T;
}

export function reportApiError(error: unknown) {
	const message = error instanceof Error ? error.message : "Terjadi kesalahan saat menghubungi server.";
	window.dispatchEvent(new CustomEvent("portal-api-error", { detail: message }));
}

export function getErrorMessage(error: unknown, fallback: string) {
	return error instanceof Error ? error.message : fallback;
}
