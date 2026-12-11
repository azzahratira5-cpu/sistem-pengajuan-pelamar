import React, {useEffect, useState} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { apiRequest, getErrorMessage, reportApiError } from "../../data/api";
import { saveApplicationDraft } from "../../data/applicationStore";
export default () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { user } = useAuth();
	type DocumentKey = "ktp" | "npwp" | "domisili" | "pernyataan" | "foto";
	type UploadedFile = { name: string; file?: File };
	type FormRouteState = {
		applicantName?: string;
		phone?: string;
		service?: string;
		documents?: Partial<Record<DocumentKey, UploadedFile>>;
		openHelp?: boolean;
	};
	const documentKeys: DocumentKey[] = ["ktp", "npwp", "domisili", "pernyataan", "foto"];
	const [routeState] = useState<FormRouteState>(() => {
		const state: unknown = location.state;
		if (typeof state !== "object" || state === null) return {};
		const values = state as Record<string, unknown>;
		return {
			applicantName: typeof values.applicantName === "string" ? values.applicantName : undefined,
			phone: typeof values.phone === "string" ? values.phone : undefined,
			service: values.service === "KK" || values.service === "KIA" ? values.service : undefined,
			documents: typeof values.documents === "object" && values.documents !== null
				? values.documents as Partial<Record<DocumentKey, UploadedFile>>
				: undefined,
			openHelp: values.openHelp === true,
		};
	});
	const [applicantName] = useState(user?.name ?? routeState.applicantName ?? "");
	const [phone, setPhone] = useState(routeState.phone ?? user?.phone ?? "");
	const [service, setService] = useState(routeState.service ?? "KK");
	const requiredDocumentKeys: DocumentKey[] = service === "KIA"
		? ["ktp", "npwp", "domisili", "foto"]
		: ["ktp", "domisili"];
	const activeDocumentKeys: DocumentKey[] = service === "KIA"
		? ["ktp", "npwp", "domisili", "foto"]
		: ["ktp", "domisili"];
	const [uploadedFiles, setUploadedFiles] = useState<Partial<Record<DocumentKey, UploadedFile>>>(routeState.documents ?? {});
	const [uploadErrors, setUploadErrors] = useState<Record<string, string>>({});
	const [draftMessage, setDraftMessage] = useState("");
	const [previewFile, setPreviewFile] = useState<{ name: string; url: string | null; isPdf: boolean } | null>(null);
	const [helpOpen, setHelpOpen] = useState(routeState.openHelp ?? false);
	const readyCount = activeDocumentKeys.filter((key) => Boolean(uploadedFiles[key])).length;
	const missingRequiredCount = requiredDocumentKeys.filter((key) => !uploadedFiles[key]).length;
	const requiredDocumentsComplete = missingRequiredCount === 0;
	const personalDetailsComplete = applicantName.trim().length > 0 && phone.replace(/\D/g, "").length >= 8;
	const canReview = requiredDocumentsComplete && personalDetailsComplete;
	const applicantInitials = applicantName.trim().split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "PL";

	useEffect(() => {
		if (routeState.service || routeState.phone || routeState.documents) return;
		let active = true;
		apiRequest<{ application: { applicantName: string; phone: string; service: string; documents: Partial<Record<DocumentKey, string>> } | null }>("/applications/draft")
			.then(({ application }) => {
				if (!active || !application) return;
				setPhone(application.phone);
				setService(application.service);
				setUploadedFiles(Object.fromEntries(
					Object.entries(application.documents).map(([key, name]) => [key, { name }]),
				) as Partial<Record<DocumentKey, UploadedFile>>);
				setDraftMessage("Draft dimuat dari server.");
			})
			.catch((error: unknown) => {
				if (active) {
					setDraftMessage(getErrorMessage(error, "Draft gagal dimuat dari server."));
					reportApiError(error);
				}
			});
		return () => { active = false; };
	}, [routeState.documents, routeState.phone, routeState.service]);

	useEffect(() => {
		if (!previewFile?.url) return;
		const objectUrl = previewFile.url;
		return () => URL.revokeObjectURL(objectUrl);
	}, [previewFile?.url]);

	function handleFile(key: DocumentKey, file: File | undefined, input?: HTMLInputElement) {
		if (!file) return;

		if (!/\.(pdf|jpe?g)$/i.test(file.name) || file.size > 2 * 1024 * 1024) {
			setUploadedFiles((current) => {
				const next = { ...current };
				delete next[key];
				return next;
			});
			setUploadErrors((current) => ({
				...current,
				[key]: "Pilih file PDF/JPG dengan ukuran maksimal 2 MB.",
			}));
			if (input) input.value = "";
			return;
		}

		setUploadedFiles((current) => ({ ...current, [key]: { name: file.name, file } }));
		setUploadErrors((current) => {
			const next = { ...current };
			delete next[key];
			return next;
		});
	}

	function handleUpload(key: DocumentKey, event: React.ChangeEvent<HTMLInputElement>) {
		handleFile(key, event.target.files?.[0], event.target);
	}

	function handleDrop(key: DocumentKey, event: React.DragEvent<HTMLDivElement>) {
		event.preventDefault();
		handleFile(key, event.dataTransfer.files[0]);
	}

	function removeFile(key: DocumentKey) {
		setUploadedFiles((current) => {
			const next = { ...current };
			delete next[key];
			return next;
		});
		void apiRequest(`/applications/draft/documents/${key}`, { method: "DELETE" })
			.catch((error: unknown) => {
				setDraftMessage(getErrorMessage(error, "Dokumen tidak dapat dihapus dari server."));
				reportApiError(error);
			});
		setUploadErrors((current) => {
			const next = { ...current };
			delete next[key];
			return next;
		});
	}

	function renderUploadButton(key: DocumentKey, label: string) {
		return (
			<label className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[20px] rounded-[7px] border border-solid border-[#DFE6F0] cursor-pointer hover:bg-slate-50">
				<span className="text-blue-600 text-xs font-bold">{label}</span>
				<input type="file" accept=".pdf,.jpg,.jpeg" className="sr-only" onChange={(event) => handleUpload(key, event)} />
			</label>
		);
	}

	function renderFileActions(key: DocumentKey, file: UploadedFile) {
		return (
			<div className="flex items-center gap-3">
				<button
					type="button"
					className="text-blue-600 text-xs font-bold hover:underline"
					onClick={() => setPreviewFile({
						name: file.name,
						url: file.file ? URL.createObjectURL(file.file) : null,
						isPdf: /\.pdf$/i.test(file.name),
					})}
				>
					Lihat
				</button>
				{renderUploadButton(key, "Ganti")}
				<button type="button" className="text-red-700 text-xs font-bold hover:underline" onClick={() => removeFile(key)}>Hapus</button>
			</div>
		);
	}

	function closePreview() {
		setPreviewFile(null);
	}

	function goToReview() {
		navigate("/P04TinjauDanKirimPengajuan", {
			state: { applicantName, phone, service, documents: uploadedFiles },
		});
	}

	async function saveDraft() {
		try {
			await saveApplicationDraft({ phone, service }, uploadedFiles);
			setDraftMessage("Draft dan dokumen tersimpan di server.");
		} catch (error) {
			setDraftMessage(getErrorMessage(error, "Draft gagal disimpan ke server."));
			reportApiError(error);
		}
	}

	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#F7F8FB] overflow-hidden">
				<div className="flex items-start self-stretch">
					<div className="flex flex-col items-start bg-white w-[248px] py-[29px] px-4">
						<div className="flex items-center self-stretch mb-8 gap-3">
							<div className="flex flex-col shrink-0 items-start bg-blue-600 pt-0.5 px-2 rounded-lg">
								<span className="text-white text-[22px] font-bold" >
									✓
								</span>
							</div>
							<span className="text-[#102B60] text-base font-bold" >
								TALITI
							</span>
						</div>
						<span className="self-stretch text-blue-600 bg-blue-50 text-[11px] font-bold py-[9px] px-3.5 mb-[33px] rounded-[7px]">
							RUANG PELAMAR
						</span>
						<span className="text-slate-500 text-[10px] font-bold mb-3.5" >
							MENU UTAMA
						</span>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/ua8awzlf_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/r0k028a7_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] font-bold py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-white py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/ya7x9ch5_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-slate-600 text-[13px] hover:text-blue-600">Riwayat pengajuan</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/tqrc3dld_expires_30_days.png"} 
								className="w-5 h-5 mr-3 rounded-lg object-fill"
							/>
							<Link to="/P08NotifikasiPelamar" className="text-slate-600 text-[13px] hover:text-blue-600">Notifikasi</Link>
							<div className="flex-1 self-stretch">
							</div>
							<div className="flex flex-col shrink-0 items-start bg-blue-100 py-0.5 px-2 rounded-[5px]">
								<span className="text-blue-600 text-[11px] font-bold" >
									3
								</span>
							</div>
						</div>
						<span className="text-slate-500 text-[10px] font-bold mb-[13px]" >
							AKUN
						</span>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/7rpuikj3_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[647px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/i1jub0zg_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P10PengaturanPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Pengaturan</Link>
						</div>
						<div className="flex flex-col items-start self-stretch bg-[#F7F9FC] py-[17px] mb-6 rounded-[10px]">
							<span className="text-gray-900 text-[13px] font-bold mb-2 ml-3.5" >
								Butuh bantuan?
							</span>
							<span className="text-slate-500 text-[11px] mb-[17px] ml-3.5" >
								Kami siap membantu Anda.
							</span>
							<button type="button" onClick={() => setHelpOpen(true)} className="text-blue-600 text-xs font-bold ml-3.5 hover:underline">
								Pusat bantuan ↗
							</button>
						</div>
						<div className="flex items-center self-stretch bg-white rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/yh9numgu_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/logout" className="flex-1 self-stretch text-red-700 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Keluar</Link>
						</div>
					</div>
					<div className="flex flex-1 flex-col gap-8">
						<div className="flex flex-col self-stretch bg-white pt-4 gap-[15px]">
							<div className="flex items-center self-stretch mx-8">
								<span className="text-slate-600 text-sm" >
									Portal Pelamar
								</span>
								<div className="flex-1 self-stretch">
								</div>
								<button type="button" aria-label="Cari layanan atau ID pengajuan" onClick={() => navigate("/P02KatalogLayanan")} className="flex shrink-0 items-center bg-[#F7F9FC] py-[11px] px-3 mr-[38px] gap-[11px] rounded-lg border border-solid border-[#DFE6F0] hover:bg-blue-50">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/k1501tec_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari layanan / ID pengajuan
									</span>
								</button>
								<button type="button" onClick={() => navigate("/P08NotifikasiPelamar")} aria-label="Buka notifikasi" className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0] hover:bg-blue-50">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/l9cs2smu_expires_30_days.png"} 
										className="w-5 h-5 mr-[7px] rounded-lg object-fill"
									/>
									<span className="text-slate-600 text-[11px] mr-[17px]" >
										Notifikasi
									</span>
									<div className="bg-red-600 w-[7px] h-[7px] rounded">
									</div>
								</button>
								<button type="button" onClick={() => navigate("/P09ProfilPelamar")} className="flex shrink-0 items-center bg-white py-[3px] rounded-lg border-0 hover:bg-slate-50">
									<span className="flex flex-col shrink-0 items-start bg-blue-100 text-blue-600 text-xs font-bold py-2.5 px-[9px] mr-3 rounded-[10px]">
										{applicantInitials}
									</span>
									<div className="flex flex-col shrink-0 items-start mr-[100px] gap-0.5">
										<span className="text-gray-900 text-[13px] font-bold" >
											{applicantName}
										</span>
										<span className="text-slate-500 text-[11px] mr-[41px]" >
											Pelamar
										</span>
									</div>
									<span className="text-slate-500 text-lg" >
										⌄
									</span>
								</button>
							</div>
							<div className="self-stretch bg-[#DFE6F0] h-[1px]">
							</div>
						</div>
						<div className="flex flex-col items-start self-stretch pb-[30px] mx-8">
							<div className="flex justify-between items-center self-stretch mb-2.5 mr-[83px]">
								<span className="text-slate-500 text-xs" >
									Pelamar  /  Layanan tersedia
								</span>
								<Link to="/P02KatalogLayanan" className="text-blue-600 text-xs font-bold hover:underline">
									← Kembali ke layanan
								</Link>
							</div>
							<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
								Pengajuan {service}
							</span>
							<span className="text-slate-500 text-sm mb-[37px]" >
								Lengkapi data dan checklist dokumen. Anda dapat menyimpan sebagai draft.
							</span>
							<nav aria-label="Tahapan pengajuan" className="flex items-center self-stretch bg-blue-50 text-[13px] font-bold py-[16px] px-[22px] mb-[21px] rounded-[9px] border border-solid border-blue-200">
								<Link to="/P02KatalogLayanan" className="text-blue-600 hover:underline">1 Pilih layanan</Link>
								<span className="mx-3 text-blue-300">─────</span>
								<span aria-current="step" className="text-blue-700">2 Data &amp; dokumen</span>
								<span className="mx-3 text-blue-300">─────</span>
								<button type="button" disabled={!canReview} onClick={goToReview} className="text-blue-600 hover:underline disabled:text-slate-400 disabled:no-underline">
									3 Tinjau &amp; kirim
								</button>
							</nav>
							<div className="flex items-start self-stretch mb-[17px] gap-6">
								<div className="flex flex-1 flex-col items-start">
									<div className="flex flex-col items-start self-stretch bg-white py-[19px] pr-5 mb-[27px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<span className="text-[#102B60] text-[17px] font-bold mb-[17px] ml-5" >
											Data Pelamar
										</span>
										<div className="flex justify-between items-center self-stretch mb-2 ml-5">
											<span className="text-slate-600 text-xs" >
												Nama lengkap
											</span>
											<span className="text-slate-600 text-xs" >
												Nomor telepon
											</span>
											<div className="w-20 h-[17px]">
											</div>
										</div>
										<div className="flex items-center self-stretch mb-[11px] ml-5 gap-5">
											<input
												type="text"
												value={applicantName}
												readOnly
												disabled
												aria-required="true"
												className="flex-1 self-stretch cursor-not-allowed text-slate-500 bg-slate-100 text-xs p-3 rounded-[7px] border border-solid border-[#DFE6F0]"
											/>
											<input
												type="tel"
												placeholder="0812 3456 7890"
												value={phone}
												onChange={(event)=>setPhone(event.target.value)}
												aria-required="true"
												className="flex-1 self-stretch text-slate-700 bg-slate-50 text-xs p-3 rounded-[7px] border border-solid border-[#DFE6F0]"
											/>
										</div>
										<div className="flex items-center gap-1 text-slate-500 text-[11px] ml-5">
											<span>Data diambil dari profil.</span>
											<Link to="/P09ProfilPelamar" className="text-blue-600 hover:underline">Ubah profil ↗</Link>
										</div>
									</div>
									<span className="text-gray-900 text-lg font-bold mb-[13px]" >
										Checklist dokumen
									</span>
									<div className="flex flex-col items-start self-stretch bg-white py-3 mb-[17px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex items-center mb-3.5 ml-[19px]">
											<span className="text-gray-900 text-sm font-bold mr-[514px]" >
												{service === "KIA" ? "1. Fotocopy Kutipan Akta Kelahiran" : "1. Buku Nikah / Kutipan Akta Perkawinan atau Akta Perceraian"}
											</span>
											<span className="text-red-700 text-[10px]" >
												Wajib *
											</span>
										</div>
										<div className="flex items-center mb-2 ml-[19px] gap-[15px]" onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop("ktp", event)}>
											{uploadedFiles.ktp
												? <><span className="text-slate-600 text-[11px]">{uploadedFiles.ktp.name}</span>{renderFileActions("ktp", uploadedFiles.ktp)}</>
												: <>{renderUploadButton("ktp", "↑ Pilih berkas")}<span className="text-slate-500 text-[11px]">atau seret berkas ke sini · PDF/JPG, maks. 2 MB</span></>}
										</div>
										{uploadErrors.ktp && <span role="alert" className="text-red-700 text-[10px] ml-[19px]">{uploadErrors.ktp}</span>}
									</div>
									<div style={{ display: service === "KIA" ? "flex" : "none" }} className="flex flex-col items-start self-stretch bg-white py-4 mb-[17px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex items-center mb-3.5 ml-[19px]">
											<span className="text-gray-900 text-sm font-bold mr-[559px]" >
												{service === "KIA" ? "2. KK asli orang tua/wali" : "2. KTP"}
											</span>
											<span className="text-red-700 text-[10px]" >
												Wajib *
											</span>
										</div>
										<div className="flex items-center mb-[15px] ml-[19px]">
											{uploadedFiles.npwp
												? <><div className="flex flex-col shrink-0 items-start bg-blue-50 py-[5px] px-3 mr-[13px] rounded-md"><span className="text-blue-600 text-[10px] font-bold">Siap dikirim</span></div><span className="text-slate-600 text-xs mr-auto">{uploadedFiles.npwp.name}</span>{renderFileActions("npwp", uploadedFiles.npwp)}</>
												: <>{renderUploadButton("npwp", "↑ Pilih berkas")}<span className="text-slate-500 text-[11px] ml-3">PDF/JPG, maks. 2 MB</span></>}
										</div>
										<span className={uploadedFiles.npwp ? "text-green-700 text-[11px] ml-[19px]" : "text-amber-700 text-[11px] ml-[19px]"}>
										{uploadedFiles.npwp ? (uploadedFiles.npwp.file ? "✓ Berkas dipilih di browser ini" : "✓ Berkas contoh demo tersedia") : "Berkas belum dipilih"}
										</span>
									</div>
									<div className="flex flex-col items-start self-stretch bg-white pt-3.5 pr-[92px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex justify-between items-center self-stretch mb-3.5 ml-[19px]">
											<span className="text-gray-900 text-sm font-bold" >
												{service === "KIA" ? "3. KTP asli kedua orang tua/wali" : "2. Surat Keterangan Pindah / Pindah Datang"}
											</span>
											<span className="text-red-700 text-[10px]" >
												Wajib *
											</span>
										</div>
										<div className="flex items-center mb-[34px] ml-[19px] gap-[15px]" onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop("domisili", event)}>
											{uploadedFiles.domisili
												? <><span className="text-slate-600 text-[11px]">{uploadedFiles.domisili.name}</span>{renderFileActions("domisili", uploadedFiles.domisili)}</>
												: <>{renderUploadButton("domisili", "↑ Pilih berkas")}<span className="text-slate-500 text-[11px]">atau seret berkas ke sini · PDF/JPG, maks. 2 MB</span></>}
										</div>
										{uploadErrors.domisili && <span role="alert" className="text-red-700 text-[10px] ml-[19px]">{uploadErrors.domisili}</span>}
									</div>
								</div>
								<div className="flex flex-col w-[338px] gap-5">
									<div className="flex flex-col items-start self-stretch bg-white py-[23px] pr-5 rounded-[10px] border border-solid border-[#DFE6F0]">
										<span className="text-[#102B60] text-[19px] font-bold mb-[7px] ml-5" >
											{service}
										</span>
										<span className="text-slate-500 text-xs mb-[26px] ml-5" >
											{service === "KIA" ? "4 checklist wajib" : "2 checklist wajib"}
										</span>
										<span className="text-gray-900 text-sm font-bold mb-4 ml-5">
											{readyCount} dari {activeDocumentKeys.length} dokumen siap
										</span>
										<div className="items-start self-stretch bg-slate-200 mb-[13px] ml-5 rounded">
											<div className="bg-blue-600 h-[7px] rounded" style={{ width: `${activeDocumentKeys.length ? readyCount * 100 / activeDocumentKeys.length : 0}%` }}>
											</div>
										</div>
										<span className="text-blue-600 text-xs font-bold mb-[21px] ml-5" >
											{activeDocumentKeys.length ? Math.round(readyCount * 100 / activeDocumentKeys.length) : 0}%
										</span>
										<span className="text-slate-500 text-xs w-60 mb-[31px] ml-5" >
											Pastikan semua dokumen wajib terunggah. Dokumen opsional dapat dilewati.
										</span>
										<span className="text-slate-500 text-[11px] ml-5">
											{draftMessage || "Draft hanya tersimpan setelah Anda menekan Simpan Draft."}
										</span>
									</div>
									<div className="flex flex-col items-start self-stretch bg-blue-50 py-[23px] pl-5 rounded-[10px] border border-solid border-blue-200">
										<span className="text-[#102B60] text-[15px] font-bold mb-[19px]" >
											Ketentuan unggahan
										</span>
										<span className="text-slate-600 text-xs w-[190px] mb-[46px]" >
											• PDF atau JPG\n• Maksimal 2 MB per dokumen\n• Teks dan cap harus terlihat jelas\n• Satu berkas untuk tiap checklist
										</span>
										<button type="button" onClick={() => setHelpOpen(true)} className="text-blue-600 text-[11px] font-bold hover:underline">
											Butuh bantuan? Buka panduan ↗
										</button>
									</div>
								</div>
							</div>
							<div style={{ display: service === "KIA" ? "none" : "flex" }} className="flex flex-col items-start bg-white w-[766px] py-4 pl-[19px] pr-[99px] mb-[17px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex items-center mb-3.5">
									<span className="text-gray-900 text-sm font-bold mr-[438px]" >
										4. Surat Pernyataan Usaha
									</span>
									<span className="text-red-700 text-[10px]" >
										Wajib *
									</span>
								</div>
								<div className="flex items-center mb-[15px] gap-3">
									{uploadedFiles.pernyataan
										? <><div className="flex flex-col shrink-0 items-start bg-blue-50 py-[5px] px-3 rounded-md"><span className="text-blue-600 text-[10px] font-bold">Siap dikirim</span></div><span className="text-slate-600 text-xs mr-auto">{uploadedFiles.pernyataan.name}</span>{renderFileActions("pernyataan", uploadedFiles.pernyataan)}</>
										: <>{renderUploadButton("pernyataan", "↑ Pilih berkas")}<span className="text-slate-500 text-[11px]">PDF/JPG, maks. 2 MB</span></>}
								</div>
								<span className={uploadedFiles.pernyataan ? "text-green-700 text-[11px]" : "text-amber-700 text-[11px]"}>
									{uploadedFiles.pernyataan ? (uploadedFiles.pernyataan.file ? "✓ Berkas dipilih di browser ini" : "✓ Berkas contoh demo tersedia") : "Berkas surat pernyataan belum dipilih"}
								</span>
							</div>
							<div style={{ display: service === "KIA" ? "flex" : "none" }} className="flex flex-col items-start bg-white w-[766px] pt-3.5 pl-[19px] pr-[99px] mb-[41px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex items-center mb-3.5">
									<span className="text-gray-900 text-sm font-bold mr-[478px]" >
							4. Foto anak untuk usia di atas 5 tahun
									</span>
									<span className="text-red-700 text-[10px]" >
										Wajib *
									</span>
								</div>
								<div className="flex items-center mb-[34px] gap-[15px]" onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop("foto", event)}>
									{uploadedFiles.foto
										? <><span className="text-slate-600 text-[11px]">{uploadedFiles.foto.name}</span>{renderFileActions("foto", uploadedFiles.foto)}</>
										: <>{renderUploadButton("foto", "↑ Pilih berkas")}<span className="text-slate-500 text-[11px]">atau seret berkas ke sini · PDF/JPG, maks. 2 MB</span></>}
								</div>
								{uploadErrors.foto && <span role="alert" className="text-red-700 text-[10px]">{uploadErrors.foto}</span>}
							</div>
							<div className="flex flex-col items-start self-stretch bg-white py-[13px] pr-5 gap-[3px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<span className={canReview ? "text-green-700 text-xs ml-5" : "text-amber-800 text-xs ml-5"} role="status">
									{!personalDetailsComplete
										? "Lengkapi nama dan nomor telepon (minimal 8 digit)."
										: !requiredDocumentsComplete
											? `Lengkapi ${missingRequiredCount} dokumen wajib yang belum diunggah.`
											: "Semua data dan dokumen wajib siap ditinjau."}
								</span>
								<div className="flex justify-between items-center self-stretch ml-5">
									<button type="button" className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[37px] rounded-[7px] border border-solid border-[#DFE6F0]"
										onClick={saveDraft}>
										<span className="text-slate-700 text-xs font-bold" >
											Simpan Draft
										</span>
									</button>
									<button type="button" className="flex flex-col shrink-0 items-start bg-slate-200 text-left py-[11px] px-[55px] rounded-[7px] border border-solid border-[#DFE6F0] disabled:cursor-not-allowed disabled:opacity-70"
										disabled={!canReview}
										title={!canReview ? (!personalDetailsComplete ? "Lengkapi nama dan nomor telepon." : `Unggah ${missingRequiredCount} dokumen wajib terlebih dahulu.`) : undefined}
										onClick={goToReview}>
										<span className="text-slate-500 text-xs font-bold" >
											Tinjau pengajuan →
										</span>
									</button>
								</div>
								{draftMessage && <span role="status" className="text-slate-500 text-[11px] mt-2">{draftMessage}</span>}
							</div>
						</div>
					</div>
				</div>
			</div>
			{previewFile && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="preview-title">
					<div className="w-full max-w-3xl rounded-xl bg-white p-6 shadow-xl">
						<div className="mb-4 flex items-center justify-between gap-4">
							<div>
								<h2 id="preview-title" className="text-lg font-bold text-slate-900">Pratinjau berkas</h2>
								<p className="text-sm text-slate-500">{previewFile.name}</p>
							</div>
							<button type="button" onClick={closePreview} aria-label="Tutup pratinjau" className="rounded-md px-3 py-2 text-slate-600 hover:bg-slate-100">Tutup</button>
						</div>
						{previewFile.url
							? previewFile.isPdf
								? <iframe title={`Pratinjau ${previewFile.name}`} src={previewFile.url} className="h-[65vh] w-full rounded border border-slate-200" />
								: <img src={previewFile.url} alt={`Pratinjau ${previewFile.name}`} className="mx-auto max-h-[65vh] max-w-full rounded object-contain" />
							: <p className="rounded-lg bg-blue-50 p-4 text-sm text-slate-700">Ini berkas contoh lokal. Konten file aslinya tidak tersedia di demo ini.</p>}
						{previewFile.url && <a href={previewFile.url} download={previewFile.name} className="mt-4 inline-block text-sm font-bold text-blue-600 hover:underline">Unduh berkas</a>}
					</div>
				</div>
			)}
			{helpOpen && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="upload-help-title">
					<div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
						<h2 id="upload-help-title" className="mb-3 text-lg font-bold text-slate-900">Panduan unggah dokumen</h2>
						<ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
							<li>Gunakan berkas PDF atau JPG/JPEG, maksimal 2 MB per dokumen.</li>
							<li>Pilih “Pilih berkas” atau seret file ke baris dokumen.</li>
							<li>Dokumen bertanda Wajib harus lengkap sebelum masuk ke halaman tinjauan.</li>
							<li>Semua unggahan hanya berjalan di browser demo dan tidak dikirim ke server.</li>
						</ul>
						<button type="button" onClick={() => setHelpOpen(false)} className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">Mengerti</button>
					</div>
				</div>
			)}
		</div>
	)
}