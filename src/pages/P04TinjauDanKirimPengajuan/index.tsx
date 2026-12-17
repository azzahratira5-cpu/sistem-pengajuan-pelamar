import React, {useState} from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { submitApplication } from "../../data/applicationStore";
import { getErrorMessage, reportApiError } from "../../data/api";
import { getRequiredDocumentKeys, isActiveService, type DocumentKey } from "../../data/applicationRequirements";

type ReviewFile = { name: string; file?: File };

type ReviewData = {
	applicantName: string;
	phone: string;
	service: string;
	childOverFive: boolean | null;
	documents: Partial<Record<DocumentKey, ReviewFile>>;
};

const kkReviewDocuments: Array<{ key: DocumentKey; label: string; required: boolean }> = [
	{ key: "ktp", label: "Buku Nikah / Kutipan Akta Perkawinan atau Kutipan Akta Perceraian", required: true },
	{ key: "domisili", label: "Surat Keterangan Pindah / Surat Keterangan Pindah Datang bagi penduduk yang pindah dalam Wilayah Negara Kesatuan Republik Indonesia", required: true },
];
const kiaReviewDocuments: Array<{ key: DocumentKey; label: string; required: boolean }> = [
	{ key: "ktp", label: "Fotokopi Kutipan Akta Kelahiran", required: true },
	{ key: "npwp", label: "KK asli orang tua/wali", required: true },
	{ key: "domisili", label: "KTP asli kedua orang tua/wali", required: true },
	{ key: "foto", label: "Untuk anak di atas 5 (lima) tahun harus melampirkan foto", required: true },
];

function isReviewData(value: unknown): value is ReviewData {
	if (typeof value !== "object" || value === null) return false;
	const data = value as Record<string, unknown>;
	if (typeof data.applicantName !== "string" || typeof data.phone !== "string" || typeof data.service !== "string" || !isActiveService(data.service) || typeof data.documents !== "object" || data.documents === null) return false;
	if (data.service === "KIA" && typeof data.childOverFive !== "boolean") return false;
	const documents = data.documents as Record<string, unknown>;
	const childOverFive = typeof data.childOverFive === "boolean" ? data.childOverFive : null;
	const requiredKeys = getRequiredDocumentKeys(data.service, childOverFive) ?? [];
	return requiredKeys.every((key) => {
		const document = documents[key];
		return typeof document === "object" && document !== null && typeof (document as Record<string, unknown>).name === "string";
	});
}

export default () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { user } = useAuth();
	const reviewData = isReviewData(location.state) ? location.state : null;
	const [accepted, setAccepted] = useState(false);
	const [previewName, setPreviewName] = useState<string | null>(null);
	const [submitError, setSubmitError] = useState("");
	const reviewDocuments = (reviewData?.service === "KIA" ? kiaReviewDocuments : kkReviewDocuments)
		.map((document) => ({
			...document,
			required: document.key !== "foto" || reviewData?.childOverFive !== false,
		}));
	const uploadedCount = reviewData ? reviewDocuments.filter((document) => Boolean(reviewData.documents[document.key])).length : 0;
	const requiredDocumentCount = reviewDocuments.filter((document) => document.required).length;
	const optionalDocumentCount = reviewDocuments.length - requiredDocumentCount;
	const uploadedOptionalCount = reviewData
		? reviewDocuments.filter((document) => !document.required && Boolean(reviewData.documents[document.key])).length
		: 0;
	if (!reviewData) return <Navigate to="/P03FormPengajuanLengkap" replace />;
	const initials = reviewData.applicantName.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "PL";
	const sendApplication = async () => {
		if (!reviewData) return;
		if (!user) {
			setSubmitError("Sesi pelamar tidak ditemukan. Silakan masuk kembali sebelum mengirim pengajuan.");
			return;
		}
		try {
			const application = await submitApplication({
				phone: reviewData.phone,
				service: reviewData.service,
				childOverFive: reviewData.childOverFive,
			}, reviewData.documents);
			navigate("/P14KonfirmasiPengajuan", {
				state: {
					applicationId: application.id,
					emailNotificationSent: application.emailNotificationSent,
				},
			});
		} catch (error) {
			setSubmitError(getErrorMessage(error, "Pengajuan gagal disimpan ke server."));
			reportApiError(error);
		}
	};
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
						<span className="self-stretch text-blue-600 bg-blue-50 text-[11px] font-bold py-[9px] px-3.5 mb-[33px] rounded-[7px]">RUANG PELAMAR</span>
						<span className="text-slate-500 text-[10px] font-bold mb-3.5" >
							MENU UTAMA
						</span>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/vm2l7pm9_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/d8afm6q1_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/5jvqvmkl_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-blue-600 text-[13px] font-bold hover:underline">
								Riwayat pengajuan
							</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/zppqswlp_expires_30_days.png"} 
								className="w-5 h-5 mr-3 rounded-lg object-fill"
							/>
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/r83vhkhy_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[647px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/tmom0469_expires_30_days.png"} 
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
							<Link to="/P03FormPengajuanLengkap" state={{ ...reviewData, openHelp: true }} className="text-blue-600 text-xs font-bold ml-3.5 hover:underline">
								Pusat bantuan ↗
							</Link>
						</div>
						<div className="flex items-center self-stretch bg-white rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/2azb9sa9_expires_30_days.png"} 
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/kretqoog_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari layanan / ID pengajuan
									</span>
								</button>
								<button type="button" onClick={() => navigate("/P09ProfilPelamar")} className="flex shrink-0 items-center bg-white py-[3px] rounded-lg border-0 hover:bg-slate-50">
									<span className="flex flex-col shrink-0 items-start bg-blue-100 text-blue-600 text-xs font-bold py-2.5 px-[9px] mr-3 rounded-[10px]">
										{initials}
									</span>
									<div className="flex flex-col shrink-0 items-start mr-[100px] gap-0.5">
										<span className="text-gray-900 text-[13px] font-bold" >
											{reviewData.applicantName}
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
						<div className="flex flex-col items-start self-stretch pb-[247px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Pelamar  /  Riwayat pengajuan
							</span>
							<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
								Tinjau pengajuan
							</span>
							<span className="text-slate-500 text-sm mb-[38px]" >
								Pastikan seluruh data sudah benar sebelum dikirim ke petugas.
							</span>
							<nav aria-label="Tahapan pengajuan" className="flex items-center self-stretch bg-blue-50 text-[13px] font-bold py-[16px] px-[22px] mb-[22px] rounded-lg border border-solid border-blue-200">
								<Link to="/P02KatalogLayanan" className="text-blue-600 hover:underline">1 Pilih layanan</Link>
								<span className="mx-3 text-blue-300">─────</span>
								<Link to="/P03FormPengajuanLengkap" state={reviewData} className="text-blue-600 hover:underline">2 Data &amp; dokumen</Link>
								<span className="mx-3 text-blue-300">─────</span>
								<span aria-current="step" className="text-blue-700">3 Tinjau &amp; kirim</span>
							</nav>
							<div className="flex items-start self-stretch mb-9 gap-6">
								<div className="flex flex-1 flex-col gap-6">
									<div className="flex flex-col items-start self-stretch bg-white py-[21px] pr-[70px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<span className="text-[#102B60] text-xl font-bold mb-[22px] ml-[22px]" >
											{reviewData.service}
										</span>
										<div className="flex items-center mb-[35px] ml-[22px] gap-12">
											<span className="text-slate-600 text-[13px]">
												Nama Pelamar<br />{reviewData.applicantName}
											</span>
											<span className="text-slate-600 text-[13px]">
												Nomor telepon<br />{reviewData.phone}
											</span>
										</div>
										<div className="flex justify-between items-center self-stretch ml-[22px]">
											<span className="text-slate-500 text-xs">Periksa kembali nama dan nomor telepon.</span>
											<Link to="/P03FormPengajuanLengkap" state={reviewData} className="text-blue-600 text-xs font-bold hover:underline">Ubah data ↗</Link>
										</div>
									</div>
									<div className="flex flex-col items-start self-stretch bg-white pt-5 pr-[79px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<span className="text-gray-900 text-[17px] font-bold mb-[33px] ml-[22px]" >
											Checklist dokumen · {uploadedCount}/{reviewDocuments.length} tersedia
										</span>
										{reviewDocuments.map((document, index) => {
											const fileName = reviewData.documents[document.key]?.name;
											return (
												<div key={document.key} className={`flex items-center self-stretch ${index === reviewDocuments.length - 1 ? "mb-14" : "mb-[38px]"} ml-[22px] gap-3`}>
													<div className="min-w-0 flex-1">
														<span className="block text-gray-900 text-[13px]">{document.label}</span>
														{fileName && <span className="block truncate text-slate-500 text-[11px]">{fileName}</span>}
													</div>
													<span className="text-slate-500 text-[11px]">{document.required ? "Wajib" : "Opsional"}</span>
													<span className={`rounded-md px-3 py-[5px] text-[10px] font-bold ${fileName ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-500"}`}>
														{fileName ? "Tersedia" : "Belum diunggah"}
													</span>
													{fileName && <button type="button" onClick={() => setPreviewName(fileName)} className="text-blue-600 text-xs font-bold hover:underline">Lihat</button>}
													<button type="button" onClick={() => navigate("/P03FormPengajuanLengkap", { state: reviewData })} className="text-blue-600 text-xs font-bold hover:underline">Ganti</button>
												</div>
											);
										})}
									</div>
								</div>
								<div className="flex flex-col items-start bg-white w-[338px] py-6 px-[22px] rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-[#102B60] text-[19px] font-bold mb-[18px]" >
										Siap mengirim?
									</span>
									<span className="text-slate-500 text-[13px] w-[252px] mb-[43px]">
										Pengajuan tersimpan di browser ini dan akan muncul pada antrean petugas di browser yang sama.
									</span>
									<span className="text-slate-600 text-[13px] w-[252px] mb-[43px]">
										{uploadedCount} dari {reviewDocuments.length} dokumen tersedia<br />
										{requiredDocumentCount} dokumen wajib
										{optionalDocumentCount > 0 && ` · ${uploadedOptionalCount} dari ${optionalDocumentCount} dokumen opsional tersedia`}
									</span>
									<label className="flex items-start mb-9 gap-3 text-slate-600 text-xs">
										<input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} className="mt-0.5 h-4 w-4 accent-blue-600" />
										<span className="w-[238px]">
											Saya menyatakan data dan dokumen yang diunggah benar.
										</span>
									</label>
									<button type="button" disabled={!accepted} className="flex flex-col items-center self-stretch bg-blue-600 text-left py-[11px] mb-5 rounded-[7px] border-0 disabled:cursor-not-allowed disabled:opacity-50"
										onClick={sendApplication}>
										<span className="text-white text-xs font-bold" >
											Kirim Pengajuan
										</span>
									</button>
									<span className="text-slate-500 text-[11px]">
										Berkas asli tidak diunggah ke server; hanya nama berkas yang disimpan secara lokal.
									</span>
									{submitError && <p role="alert" className="mt-3 text-xs text-red-700">{submitError}</p>}
								</div>
							</div>
							<button type="button" className="flex flex-col items-start bg-white text-left py-[11px] px-[39px] mb-8 rounded-[7px] border border-solid border-[#DFE6F0]"
								onClick={()=>navigate("/P03FormPengajuanLengkap", { state: reviewData })}>
								<span className="text-slate-700 text-xs font-bold" >
									← Kembali mengedit
								</span>
							</button>
							<div className="flex flex-col items-start self-stretch bg-amber-50 pt-[19px] rounded-[9px] border border-solid border-amber-200">
								<span className="text-amber-800 text-[15px] font-bold mb-[11px] ml-5" >
									Unggahan bukan persetujuan
								</span>
								<span className="text-amber-800 text-[13px] mb-[31px] ml-5" >
									Status Lengkap baru diberikan setelah dokumen diperiksa Petugas. Pantau status di menu Riwayat pengajuan.
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
			{previewName && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="review-file-title">
					<div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
						<h2 id="review-file-title" className="mb-2 text-lg font-bold text-slate-900">Detail berkas</h2>
						<p className="mb-2 text-sm text-slate-700">{previewName}</p>
						<p className="mb-5 text-sm text-slate-500">Nama berkas diteruskan dari formulir lokal. Buka tahap sebelumnya untuk melihat atau mengganti file.</p>
						<div className="flex justify-end gap-3">
							<button type="button" onClick={() => setPreviewName(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">Tutup</button>
							<button type="button" onClick={() => navigate("/P03FormPengajuanLengkap", { state: reviewData })} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">Kembali ke formulir</button>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}