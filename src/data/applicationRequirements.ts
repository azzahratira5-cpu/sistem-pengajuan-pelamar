export type ActiveService = "KK" | "KIA";
export type DocumentKey = "ktp" | "npwp" | "domisili" | "foto";

export const documentKeysByService: Record<ActiveService, readonly DocumentKey[]> = {
	KK: ["ktp", "domisili"],
	KIA: ["ktp", "npwp", "domisili", "foto"],
};

export function isActiveService(service: string): service is ActiveService {
	return service === "KK" || service === "KIA";
}

export function getRequiredDocumentKeys(service: string, childOverFive: boolean | null = true): readonly DocumentKey[] | undefined {
	if (!isActiveService(service)) return undefined;
	if (service === "KIA" && childOverFive === false) {
		return documentKeysByService.KIA.filter((key) => key !== "foto");
	}
	return documentKeysByService[service];
}

export function isDocumentKeyForService(service: string, key: string): key is DocumentKey {
	return (isActiveService(service) ? documentKeysByService[service] : []).some((allowedKey) => allowedKey === key);
}
