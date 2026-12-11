import React, {useRef, useState} from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { downloadApplicationDocument, resubmitApplication, uploadApplicationDocument, useApplicationData } from "../../data/applicationStore";
export default function P06DetailDanPerbaikanDokumen() {
	const location = useLocation();
	const { user } = useAuth();
	const { applications, loading } = useApplicationData();
	const applicationId = (location.state as { applicationId?: string } | null)?.applicationId;
	const application = applications.find((item) => item.id === applicationId);
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const locationInput = useRef<HTMLInputElement>(null);
	const domicileInput = useRef<HTMLInputElement>(null);
	const [locationFile, setLocationFile] = useState<File | null>(null);
	const [domicileFile, setDomicileFile] = useState<File | null>(null);
	const [localMessage, setLocalMessage] = useState("");
	const [saving, setSaving] = useState(false);
	const selectFile = (file: File | undefined, kind: "location" | "domicile") => {
		if (!file) return;
		const validType = ["application/pdf", "image/jpeg", "image/png"].includes(file.type);
		if (!validType || file.size > 2 * 1024 * 1024) {
			setLocalMessage("File tidak diterima. Pilih PDF/JPG/PNG berukuran maksimal 2 MB.");
			return;
		}
		(kind === "location" ? setLocationFile : setDomicileFile)(file);
		setLocalMessage(`${file.name} siap diunggah.`);
	};
	const saveCorrections = async (resubmit = false) => {
		if (!applicationId) return;
		setSaving(true);
		try {
			if (locationFile) await uploadApplicationDocument(applicationId, "foto", locationFile);
			if (domicileFile) await uploadApplicationDocument(applicationId, "domisili", domicileFile);
			if (resubmit) {
				await resubmitApplication(applicationId);
				setLocalMessage("Perbaikan berhasil dikirim ke server. Status permohonan kembali menunggu pemeriksaan.");
				setLocationFile(null);
				setDomicileFile(null);
			} else {
				setLocalMessage("Dokumen perbaikan berhasil disimpan di server.");
			}
		} catch (error) {
			setLocalMessage(error instanceof Error ? error.message : "Dokumen perbaikan gagal disimpan.");
		} finally {
			setSaving(false);
		}
	};
	const downloadDocument = async (key: "ktp" | "npwp" | "domisili" | "pernyataan" | "foto") => {
		const fileName = application?.documents[key];
		if (!applicationId || !fileName) {
			setLocalMessage("Dokumen ini belum tersedia di server.");
			return;
		}
		try {
			await downloadApplicationDocument(applicationId, key, fileName);
		} catch (error) {
			setLocalMessage(error instanceof Error ? error.message : "Dokumen gagal diunduh.");
		}
	};
	if (loading) return <main className="p-8 text-center text-slate-600">Memuat permohonan...</main>;
	if (!applicationId || !application || application.status !== "Kurang") {
		return <Navigate to="/P05RiwayatPengajuan" replace />;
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
						<input
							placeholder="RUANG PELAMAR"
							value={input1}
							onChange={(event)=>onChangeInput1(event.target.value)}
							className="self-stretch text-blue-600 bg-blue-50 text-[11px] font-bold py-[9px] px-3.5 mb-[33px] rounded-[7px] border-0"
						/>
						<span className="text-slate-500 text-[10px] font-bold mb-3.5" >
							MENU UTAMA
						</span>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/izyhf6pw_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/6xfzpo05_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/kzw2p48c_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-blue-600 text-[13px] font-bold">Riwayat pengajuan</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/hsptevgz_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/snbbyjg1_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[647px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/rwznok3b_expires_30_days.png"} 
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
							<span className="text-blue-600 text-xs font-bold ml-3.5" >
								Pusat bantuan  ↗
							</span>
						</div>
						<div className="flex items-center self-stretch bg-white rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/igq3hl6r_expires_30_days.png"} 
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
								<Link to="/P05RiwayatPengajuan" className="flex shrink-0 items-center bg-[#F7F9FC] py-[11px] px-3 mr-[38px] gap-[11px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/ek0gypjj_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari layanan / ID pengajuan
									</span>
								</Link>
								<Link to="/P08NotifikasiPelamar" className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/rw2v3cgk_expires_30_days.png"} 
										className="w-5 h-5 mr-[7px] rounded-lg object-fill"
									/>
									<span className="text-slate-600 text-[11px] mr-[17px]" >
										Notifikasi
									</span>
									<div className="bg-red-600 w-[7px] h-[7px] rounded">
									</div>
								</Link>
								<div className="flex shrink-0 items-center bg-white py-[3px] rounded-lg">
									<Link to="/P09ProfilPelamar" className="flex flex-col shrink-0 items-start bg-blue-100 text-left py-2.5 px-[9px] mr-3 rounded-[10px] border-0">
										<span className="text-blue-600 text-xs font-bold" >
											{user?.name.slice(0, 2).toUpperCase() ?? "PL"}
										</span>
									</Link>
									<div className="flex flex-col shrink-0 items-start mr-[100px] gap-0.5">
										<span className="text-gray-900 text-[13px] font-bold" >
											{user?.name ?? "Pelamar"}
										</span>
										<span className="text-slate-500 text-[11px] mr-[41px]" >
											Pelamar
										</span>
									</div>
									<span className="text-slate-500 text-lg" >
										⌄
									</span>
								</div>
							</div>
							<div className="self-stretch bg-[#DFE6F0] h-[1px]">
							</div>
						</div>
						<div className="flex flex-col items-start self-stretch pb-[43px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Pelamar  /  Riwayat pengajuan
							</span>
							<div className="flex justify-between items-start self-stretch mb-[7px] mr-8">
								<span className="text-gray-900 text-[28px] font-bold" >
									Detail pengajuan
								</span>
								<div className="flex flex-col shrink-0 items-start bg-orange-100 py-[5px] pl-3 pr-6 rounded-md">
									<span className="text-orange-800 text-[10px] font-bold" >
										{application.status}
									</span>
								</div>
							</div>
							<span className="text-slate-500 text-sm mb-[39px]" >
								{application.id} · {application.service} · Diajukan {new Date(application.createdAt).toLocaleDateString("id-ID")}
							</span>
							<div className="flex flex-col items-start self-stretch bg-orange-50 py-5 mb-[22px] gap-2.5 rounded-[10px] border border-solid border-orange-200">
								<span className="text-orange-800 text-[17px] font-bold ml-5" >
									Perbaikan diperlukan
								</span>
								<span className="text-orange-800 text-[13px] ml-5" >
									Permohonan ini memerlukan perbaikan. Unggah dokumen yang diminta petugas, lalu kirim ulang untuk diperiksa kembali.
								</span>
							</div>
							<div className="flex flex-col items-start self-stretch bg-white py-[15px] mb-[25px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<span className="text-[#102B60] text-[17px] font-bold mb-2 ml-5" >
									{application.service} · {Object.keys(application.documents).length} dokumen tersimpan
								</span>
								<div className="flex items-center mb-1.5 ml-5 gap-[26px]">
									<div className="shrink-0 items-start bg-slate-200 pr-[459px] rounded">
										<div className="bg-blue-600 w-[306px] h-2 rounded">
										</div>
									</div>
									<span className="text-blue-600 text-lg font-bold" >
										40%
									</span>
								</div>
								<span className="text-slate-500 text-[11px] ml-5" >
									Terakhir diperiksa hari ini, 10.05 WIB
								</span>
							</div>
							<div className="flex items-start self-stretch mb-[11px] gap-6">
								<div className="flex flex-1 flex-col gap-[17px]">
									<div className="flex flex-col items-start self-stretch bg-white pt-3.5 rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex items-center mb-1 ml-5">
											<span className="text-gray-900 text-sm font-bold mr-[440px]" >
												Fotokopi KTP
											</span>
											<div className="flex flex-col shrink-0 items-start bg-amber-100 py-[5px] px-3 rounded-md">
												<span className="text-amber-800 text-[10px] font-bold" >
													Menunggu
												</span>
											</div>
										</div>
										<span className="text-slate-500 text-[10px] mb-[19px] ml-5" >
											Wajib
										</span>
										<div className="flex justify-between items-center self-stretch mb-[33px] ml-5">
											<span className="text-slate-600 text-xs" >
												KTP_Budi.jpg · 640 KB
											</span>
											<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => void downloadDocument("ktp")}>Lihat / Unduh</button>
											<div className="w-[124px] h-[17px]">
											</div>
										</div>
									</div>
									<div className="flex flex-col items-start self-stretch bg-white pt-3.5 rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex items-center mb-1 ml-5">
											<span className="text-gray-900 text-sm font-bold mr-[488px]" >
												NPWP
											</span>
											<div className="flex flex-col shrink-0 items-start bg-green-100 py-[5px] pl-3 pr-6 rounded-md">
												<span className="text-green-800 text-[10px] font-bold" >
													Lengkap
												</span>
											</div>
										</div>
										<span className="text-slate-500 text-[10px] mb-[19px] ml-5" >
											Wajib
										</span>
										<div className="flex justify-between items-center self-stretch mb-[33px] ml-5">
											<span className="text-slate-600 text-xs" >
												NPWP_Budi.pdf · 486 KB
											</span>
											<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => void downloadDocument("npwp")}>Lihat / Unduh</button>
											<div className="w-[138px] h-[17px]">
											</div>
										</div>
									</div>
									<div className="flex flex-col items-start self-stretch bg-[#FFFBF5] py-[11px] pr-5 rounded-[10px] border border-solid border-orange-300">
										<div className="flex items-center mb-1 ml-5">
											<span className="text-gray-900 text-sm font-bold mr-[437px]" >
												Surat Domisili
											</span>
											<div className="flex flex-col shrink-0 items-start bg-orange-100 py-[5px] pl-3 pr-6 rounded-md">
												<span className="text-orange-800 text-[10px] font-bold" >
													Kurang
												</span>
											</div>
										</div>
										<span className="text-slate-500 text-[10px] mb-2.5 ml-5" >
											Opsional
										</span>
										<div className="flex justify-between items-start self-stretch py-[9px] ml-5">
											<div className="flex flex-col shrink-0 items-start gap-[11px]">
												<span className="text-slate-600 text-xs mr-[101px]" >
													{domicileFile ? `${domicileFile.name} · ${(domicileFile.size / 1024).toFixed(0)} KB` : application.documents.domisili ?? "Belum ada dokumen"}
												</span>
												<span className="text-orange-800 text-[10px]" >
													Dokumen tersimpan: {application.documents.domisili ? "tersedia" : "belum diunggah"}
												</span>
											</div>
											<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => void downloadDocument("domisili")}>Lihat / Unduh</button>
											<button type="button" className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-[26px] rounded-[7px] border-0" onClick={() => domicileInput.current?.click()}>
												<span className="text-white text-xs font-bold" >
													↑ Unggah Ulang
												</span>
											</button>
											<input ref={domicileInput} type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className="hidden" onChange={(event) => selectFile(event.target.files?.[0], "domicile")} />
										</div>
									</div>
								</div>
								<div className="flex flex-col shrink-0 items-start bg-white pt-5 pl-5 pr-[153px] rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-[#102B60] text-[17px] font-bold mb-[31px]" >
										Riwayat aktivitas
									</span>
									<span className="text-slate-500 text-[11px] mb-2" >
										Hari ini · 10.05
									</span>
									<span className="text-slate-600 text-xs mb-[35px]" >
										Petugas meminta perbaikan.
									</span>
									<span className="text-slate-500 text-[11px] mb-2" >
										Hari ini · 09.50
									</span>
									<span className="text-slate-600 text-xs mb-[35px]" >
										NPWP &amp; pernyataan lengkap.
									</span>
									<span className="text-slate-500 text-[11px] mb-2" >
										Hari ini · 09.15
									</span>
									<span className="text-slate-600 text-xs mb-[35px]" >
										Pemeriksaan dimulai.
									</span>
									<span className="text-slate-500 text-[11px] mb-2" >
										Hari ini · 08.15
									</span>
									<span className="text-slate-600 text-xs mb-[60px]" >
										Pengajuan berhasil dikirim.
									</span>
								</div>
							</div>
							<div className="flex items-start self-stretch py-1.5 mb-10 gap-6">
								<div className="flex flex-1 flex-col gap-[17px]">
									<div className="flex flex-col items-start self-stretch bg-white pt-3.5 rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex items-center mb-1 ml-5">
											<span className="text-gray-900 text-sm font-bold mr-[367px]" >
												Surat Pernyataan Usaha
											</span>
											<div className="flex flex-col shrink-0 items-start bg-green-100 py-[5px] pl-3 pr-6 rounded-md">
												<span className="text-green-800 text-[10px] font-bold" >
													Lengkap
												</span>
											</div>
										</div>
										<span className="text-slate-500 text-[10px] mb-[19px] ml-5" >
											Wajib
										</span>
										<div className="flex justify-between items-center self-stretch mb-[33px] ml-5">
											<span className="text-slate-600 text-xs" >
												Pernyataan_Usaha.pdf · 720 KB
											</span>
											<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => void downloadDocument("pernyataan")}>Lihat / Unduh</button>
											<div className="w-[175px] h-[17px]">
											</div>
										</div>
									</div>
									<div className="flex flex-col items-start self-stretch bg-white py-[17px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex justify-between items-center self-stretch mb-1 ml-5 mr-[93px]">
											<span className="text-gray-900 text-sm font-bold" >
												Foto Lokasi Usaha
											</span>
											<div className="flex flex-col shrink-0 items-start bg-blue-50 py-[5px] pl-3 pr-[37px] rounded-md">
												<span className="text-blue-600 text-[10px] font-bold" >
													Belum diunggah
												</span>
											</div>
										</div>
										<span className="text-slate-500 text-[10px] mb-2.5 ml-5" >
											Wajib
										</span>
										<div className="flex justify-between items-center self-stretch mx-5">
											<span className="text-slate-500 text-xs" >
												{locationFile ? `${locationFile.name} · ${(locationFile.size / 1024).toFixed(0)} KB · siap diunggah` : application.documents.foto ?? "Belum ada file. PDF/JPG/PNG, maksimal 2 MB."}
											</span>
											<button type="button" className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-11 rounded-[7px] border border-solid border-[#DFE6F0]" onClick={() => locationInput.current?.click()}>
												<span className="text-slate-700 text-xs font-bold" >
													↑ Unggah
												</span>
											</button>
											<input ref={locationInput} type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className="hidden" onChange={(event) => selectFile(event.target.files?.[0], "location")} />
										</div>
									</div>
								</div>
								<div className="flex flex-col shrink-0 items-start bg-blue-50 pt-5 pl-5 pr-[34px] rounded-[10px] border border-solid border-blue-200">
									<span className="text-[#102B60] text-[15px] font-bold mb-[18px]" >
										Tentang unggah ulang
									</span>
									<span className="text-slate-600 text-xs w-[284px] mb-[63px]" >
										Dokumen Lengkap dikunci. Unggah ulang hanya dokumen yang diminta diperbaiki. Status dokumen revisi kembali menjadi Menunggu.
									</span>
								</div>
							</div>
							<div className="flex flex-col items-start self-stretch bg-white py-[17px] pr-5 gap-[19px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="mx-5 text-xs text-slate-500" role="status">Dokumen disimpan ke server saat Anda memilih Simpan perubahan atau Kirim ulang.</div>
								{localMessage && <div className="mx-5 text-xs text-blue-700" role="status">{localMessage}</div>}
								<span className="text-slate-500 text-xs ml-5" >
									Lengkapi Foto Lokasi Usaha dan unggah ulang Surat Domisili sebelum mengirim ulang.
								</span>
								<div className="flex items-center self-stretch ml-5">
									<Link to="/P05RiwayatPengajuan" className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[34px] rounded-[7px] border border-solid border-[#DFE6F0]">
										<span className="text-slate-700 text-xs font-bold" >
											← Kembali
										</span>
									</Link>
									<div className="flex-1 self-stretch">
									</div>
									<button type="button" disabled={saving || (!locationFile && !domicileFile)} className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[30px] mr-[19px] rounded-[7px] border border-solid border-[#DFE6F0] disabled:opacity-50" onClick={() => void saveCorrections()}>
										<span className="text-slate-700 text-xs font-bold" >
											Simpan perubahan
										</span>
									</button>
									<button type="button" disabled={saving || (!locationFile && !domicileFile)} className={`flex flex-col shrink-0 items-start text-left py-[11px] px-14 rounded-[7px] border border-solid border-[#DFE6F0] ${locationFile || domicileFile ? "bg-blue-600" : "bg-slate-200"} disabled:opacity-50`} onClick={() => void saveCorrections(true)}>
										<span className={`${locationFile || domicileFile ? "text-white" : "text-slate-500"} text-xs font-bold`} >
											{saving ? "Mengirim..." : "Kirim ulang"}
										</span>
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}