import React, {useState} from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { downloadApplicationDocument, useApplicationData } from "../../data/applicationStore";
import type { DocumentKey } from "../../data/applicationStore";
import { reportApiError } from "../../data/api";
export default () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { user } = useAuth();
	const { applications, loading } = useApplicationData();
	const applicationId = (location.state as { applicationId?: string } | null)?.applicationId;
	const selectedApplication = applications.find((application) => application.id === applicationId);
	const documentLabels: Record<string, string> = {
		ktp: "Fotokopi KTP",
		npwp: "NPWP",
		domisili: "Surat Domisili",
		pernyataan: "Surat Pernyataan Usaha",
		foto: "Foto Lokasi Usaha",
	};
	const uploadedDocuments = Object.entries(selectedApplication?.documents ?? {}).filter(([, fileName]) => Boolean(fileName));
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const [input7, onChangeInput7] = useState('');
	const [input8, onChangeInput8] = useState('');
	const [input9, onChangeInput9] = useState('');
	const [input10, onChangeInput10] = useState('');
	const [input11, onChangeInput11] = useState('');
	if (loading) return <main className="p-8 text-center text-slate-600">Memuat permohonan...</main>;
	if (!selectedApplication) return <Navigate to="/T02AntreanPengajuan" replace />;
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
							placeholder="RUANG PETUGAS"
							value={input1}
							onChange={(event)=>onChangeInput1(event.target.value)}
							className="self-stretch text-blue-600 bg-blue-50 text-[11px] font-bold py-[9px] px-3.5 mb-[33px] rounded-[7px] border-0"
						/>
						<span className="text-slate-500 text-[10px] font-bold mb-3.5" >
							MENU UTAMA
						</span>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/lhrl8o59_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T01DashboardPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/895ytmse_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T02AntreanPengajuan" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] font-bold py-[13px] mr-1 border-0 hover:text-blue-600">Pengajuan masuk</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[53px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/sdrcjv9t_expires_30_days.png"} 
								className="w-5 h-5 mr-3 rounded-lg object-fill"
							/>
							<Link to="/T07NotifikasiPetugas" className="text-slate-600 text-[13px] hover:text-blue-600">Notifikasi</Link>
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/tqtndggy_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T08ProfilPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[702px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/4wio7bxz_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T09PengaturanPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Pengaturan</Link>
						</div>
						<div className="flex flex-col items-start self-stretch bg-[#F7F9FC] py-[17px] mb-6 rounded-[10px]">
							<span className="text-gray-900 text-[13px] font-bold mb-2 ml-3.5" >
								Butuh bantuan?
							</span>
							<span className="text-slate-500 text-[11px] mb-[17px] ml-3.5" >
								Hubungi pengelola instansi.
							</span>
							<span className="text-blue-600 text-xs font-bold ml-3.5" >
								Pusat bantuan  ↗
							</span>
						</div>
						<div className="flex items-center self-stretch bg-white rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/dnicfpv8_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/logout" className="flex-1 self-stretch text-red-700 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Keluar</Link>
						</div>
					</div>
					<div className="flex flex-1 flex-col gap-8">
						<div className="flex flex-col self-stretch bg-white pt-4 gap-[15px]">
							<div className="flex items-center self-stretch mx-8">
								<span className="text-slate-600 text-sm" >
									Ruang kerja Petugas
								</span>
								<div className="flex-1 self-stretch">
								</div>
								<div className="flex shrink-0 items-center bg-[#F7F9FC] py-[11px] px-3 mr-[38px] gap-[11px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/f5jgr7j4_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari nama / ID pengajuan
									</span>
								</div>
								<div className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/8xf1t6r6_expires_30_days.png"} 
										className="w-5 h-5 mr-[7px] rounded-lg object-fill"
									/>
									<span className="text-slate-600 text-[11px] mr-[17px]" >
										Notifikasi
									</span>
									<div className="bg-red-600 w-[7px] h-[7px] rounded">
									</div>
								</div>
								<div className="flex shrink-0 items-center bg-white py-[3px] rounded-lg">
									<button className="flex flex-col shrink-0 items-start bg-blue-100 text-left py-2.5 px-[9px] mr-3 rounded-[10px] border-0"
										onClick={()=>navigate("/T08ProfilPetugas")}>
										<span className="text-blue-600 text-xs font-bold" >
											RN
										</span>
									</button>
									<div className="flex flex-col shrink-0 items-start mr-[92px] gap-0.5">
										<span className="text-gray-900 text-[13px] font-bold mr-5" >
											{user?.name ?? "Petugas"}
										</span>
										<span className="text-slate-500 text-[11px]" >
											Petugas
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
						<div className="flex flex-col items-start self-stretch pb-[31px] mx-8">
							<div className="flex justify-between items-center self-stretch mb-[18px] mr-[67px]">
								<span className="text-slate-500 text-xs" >
									Petugas  /  Pengajuan masuk
								</span>
								<span className="text-blue-600 text-xs font-bold" >
									← Kembali ke antrean
								</span>
							</div>
							<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
								Detail Pengajuan — {selectedApplication.applicantName}
							</span>
							<span className="text-slate-500 text-sm mb-[41px]" >
								{selectedApplication
									? `${selectedApplication.id} · ${selectedApplication.service} · ${new Date(selectedApplication.createdAt).toLocaleString("id-ID")}`
									: "IU-2026-0142 · Izin Usaha · 17 November 2026, 08.15 WIB"}
							</span>
							<div className="flex flex-col items-start self-stretch bg-white py-[17px] pr-[22px] mb-6 rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex items-center mb-[3px] ml-[22px]">
									<span className="text-[#102B60] text-[19px] font-bold mr-[480px]" >
										{selectedApplication.applicantName}
									</span>
									<div className={`flex flex-col shrink-0 items-start text-left py-[5px] px-3 mr-[113px] rounded-md border-0 ${selectedApplication.status === "Menunggu" ? "bg-amber-100" : "bg-orange-50"}`}>
										<span className="text-orange-800 text-[11px] font-bold">
											{selectedApplication.status}
										</span>
									</div>
									<span className="text-blue-600 text-[13px] font-bold" >
										{selectedApplication
											? `${uploadedDocuments.length}/5 dokumen diunggah`
											: "2/5 dokumen lengkap · 40%"}
									</span>
								</div>
								<div className="flex justify-between items-center self-stretch mb-[11px] ml-[22px]">
									<span className="text-slate-600 text-xs" >
										{selectedApplication.applicantEmail} · {selectedApplication.phone}
									</span>
									<div className="shrink-0 items-start bg-slate-200 pr-[181px] rounded">
										<div className="bg-blue-600 w-[120px] h-[7px] rounded">
										</div>
									</div>
								</div>
								<div className="flex items-center ml-[22px]">
									<span className="text-slate-500 text-xs mr-[547px]" >
										{selectedApplication.service} · dokumen yang diunggah
									</span>
									<span className="text-slate-500 text-[11px]" >
										Petugas: {user?.name ?? "Petugas"}
									</span>
								</div>
							</div>
							<div style={{ display: selectedApplication ? "none" : undefined }} className="flex items-center self-stretch mb-3.5 gap-6">
								<div className="flex flex-1 flex-col gap-4">
									<div className="flex flex-col items-start self-stretch bg-white py-[15px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex items-center self-stretch mb-[1px] ml-5 mr-14">
											<span className="text-gray-900 text-[15px] font-bold" >
												Fotokopi KTP
											</span>
											<div className="flex-1 self-stretch">
											</div>
											<button className="flex flex-col shrink-0 items-start bg-amber-100 text-left py-[5px] px-3 mr-[106px] rounded-md border-0"
												onClick={()=>alert("Pressed!")}>
												<span className="text-amber-800 text-[11px] font-bold" >
													Menunggu
												</span>
											</button>
											<span className="text-blue-600 text-[11px] font-bold" >
												Lihat Dokumen ↗   ↓ Unduh
											</span>
										</div>
										<span className="text-slate-500 text-[10px] mb-3.5 ml-5" >
											Wajib
										</span>
										<div className="flex items-center mb-[7px] ml-5">
											<span className="text-slate-500 text-[11px] mr-[171px]" >
												Status
											</span>
											<span className="text-slate-500 text-[11px]" >
												Komentar
											</span>
										</div>
										<div className="flex items-center self-stretch mx-5 gap-[22px]">
											<div className="flex flex-col shrink-0 items-start bg-white py-[9px] pl-3 pr-[89px] rounded-md border border-solid border-[#DFE6F0]">
												<span className="text-slate-600 text-xs" >
													Menunggu     ▾
												</span>
											</div>
											<input
												placeholder="Tulis komentar untuk Pelamar..."
												value={input7}
												onChange={(event)=>onChangeInput7(event.target.value)}
												className="flex-1 self-stretch text-slate-500 bg-white text-xs py-[9px] px-3 rounded-md border border-solid border-[#DFE6F0]"
											/>
										</div>
									</div>
									<div className="flex flex-col items-start self-stretch bg-white py-[15px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex items-center self-stretch mb-[1px] ml-5 mr-14">
											<span className="text-gray-900 text-[15px] font-bold" >
												NPWP
											</span>
											<div className="flex-1 self-stretch">
											</div>
											<button className="flex flex-col shrink-0 items-start bg-green-100 text-left py-[5px] px-3 mr-[113px] rounded-md border-0"
												onClick={()=>alert("Pressed!")}>
												<span className="text-green-800 text-[11px] font-bold" >
													Lengkap
												</span>
											</button>
											<span className="text-blue-600 text-[11px] font-bold" >
												Lihat Dokumen ↗   ↓ Unduh
											</span>
										</div>
										<span className="text-slate-500 text-[10px] mb-3.5 ml-5" >
											Wajib
										</span>
										<div className="flex items-center mb-[7px] ml-5">
											<span className="text-slate-500 text-[11px] mr-[171px]" >
												Status
											</span>
											<span className="text-slate-500 text-[11px]" >
												Komentar
											</span>
										</div>
										<div className="flex items-center self-stretch mx-5 gap-[22px]">
											<div className="flex flex-col shrink-0 items-start bg-white py-[9px] pl-3 pr-[101px] rounded-md border border-solid border-[#DFE6F0]">
												<span className="text-slate-600 text-xs" >
													Lengkap     ▾
												</span>
											</div>
											<input
												placeholder="Tulis komentar untuk Pelamar..."
												value={input8}
												onChange={(event)=>onChangeInput8(event.target.value)}
												className="flex-1 self-stretch text-slate-500 bg-white text-xs py-[9px] px-3 rounded-md border border-solid border-[#DFE6F0]"
											/>
										</div>
									</div>
								</div>
								<div className="flex flex-col shrink-0 items-start bg-blue-50 pt-5 pl-5 pr-[138px] rounded-[10px] border border-solid border-blue-200">
									<span className="text-[#102B60] text-[17px] font-bold mb-[21px]" >
										Panduan pemeriksaan
									</span>
									<span className="text-slate-600 text-xs w-52 mb-[97px]" >
										Menunggu\nDokumen belum diperiksa.\n\nLengkap\nDokumen valid dan terbaca jelas.\n\nKurang\nPerlu perbaikan; komentar wajib diisi.
									</span>
								</div>
							</div>
							{selectedApplication && (
								<div className="mb-6 flex flex-col gap-3 rounded-[10px] border border-solid border-[#DFE6F0] bg-white p-5">
									<h2 className="text-base font-bold text-[#102B60]">Dokumen pengajuan</h2>
									{uploadedDocuments.length === 0
										? <p className="text-sm text-slate-500">Belum ada nama dokumen yang tersimpan.</p>
										: (uploadedDocuments as Array<[DocumentKey, string]>).map(([key, fileName]) => (
											<div key={key} className="flex items-center justify-between border-b border-slate-100 py-2 text-sm">
												<span className="text-slate-700">{documentLabels[key] ?? key}</span>
												<span className="text-slate-500">{fileName}</span>
												<button
													type="button"
													className="font-bold text-blue-600 hover:underline"
													onClick={() => void downloadApplicationDocument(selectedApplication.id, key, fileName).catch(reportApiError)}
												>
													Lihat / Unduh
												</button>
											</div>
										))}
									<p className="text-xs text-slate-500">Berkas disimpan di server dan dapat diunduh oleh petugas berwenang.</p>
								</div>
							)}
							<div style={{ display: selectedApplication ? "none" : undefined }} className="flex items-center self-stretch mb-10 gap-6">
								<div className="flex flex-1 flex-col gap-4">
									<div className="flex flex-col items-start self-stretch bg-[#FFFBF5] py-[15px] rounded-[10px] border border-solid border-orange-300">
										<div className="flex items-center self-stretch mb-[1px] ml-5 mr-14">
											<span className="text-gray-900 text-[15px] font-bold" >
												Surat Domisili
											</span>
											<div className="flex-1 self-stretch">
											</div>
											<button className="flex flex-col shrink-0 items-start bg-orange-50 text-left py-[5px] px-3 mr-[120px] rounded-md border-0"
												onClick={()=>alert("Pressed!")}>
												<span className="text-orange-800 text-[11px] font-bold" >
													Kurang
												</span>
											</button>
											<span className="text-blue-600 text-[11px] font-bold" >
												Lihat Dokumen ↗   ↓ Unduh
											</span>
										</div>
										<span className="text-slate-500 text-[10px] mb-3.5 ml-5" >
											Opsional
										</span>
										<div className="flex items-center mb-[7px] ml-5">
											<span className="text-slate-500 text-[11px] mr-[171px]" >
												Status
											</span>
											<span className="text-slate-500 text-[11px]" >
												Komentar *
											</span>
										</div>
										<div className="flex items-center self-stretch mx-5 gap-[22px]">
											<div className="flex flex-col shrink-0 items-start bg-white py-[9px] pl-3 pr-[110px] rounded-md border border-solid border-[#DFE6F0]">
												<span className="text-slate-600 text-xs" >
													Kurang     ▾
												</span>
											</div>
											<input
												placeholder="Cap kelurahan tidak jelas"
												value={input9}
												onChange={(event)=>onChangeInput9(event.target.value)}
												className="flex-1 self-stretch text-orange-800 bg-white text-xs py-[9px] px-3 rounded-md border border-solid border-[#DFE6F0]"
											/>
										</div>
									</div>
									<div className="flex flex-col items-start self-stretch bg-white py-[15px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex items-center self-stretch mb-[1px] ml-5 mr-14">
											<span className="text-gray-900 text-[15px] font-bold" >
												Surat Pernyataan Usaha
											</span>
											<div className="flex-1 self-stretch">
											</div>
											<button className="flex flex-col shrink-0 items-start bg-green-100 text-left py-[5px] px-3 mr-[113px] rounded-md border-0"
												onClick={()=>alert("Pressed!")}>
												<span className="text-green-800 text-[11px] font-bold" >
													Lengkap
												</span>
											</button>
											<span className="text-blue-600 text-[11px] font-bold" >
												Lihat Dokumen ↗   ↓ Unduh
											</span>
										</div>
										<span className="text-slate-500 text-[10px] mb-3.5 ml-5" >
											Wajib
										</span>
										<div className="flex items-center mb-[7px] ml-5">
											<span className="text-slate-500 text-[11px] mr-[171px]" >
												Status
											</span>
											<span className="text-slate-500 text-[11px]" >
												Komentar
											</span>
										</div>
										<div className="flex items-center self-stretch mx-5 gap-[22px]">
											<div className="flex flex-col shrink-0 items-start bg-white py-[9px] pl-3 pr-[101px] rounded-md border border-solid border-[#DFE6F0]">
												<span className="text-slate-600 text-xs" >
													Lengkap     ▾
												</span>
											</div>
											<input
												placeholder="Tulis komentar untuk Pelamar..."
												value={input10}
												onChange={(event)=>onChangeInput10(event.target.value)}
												className="flex-1 self-stretch text-slate-500 bg-white text-xs py-[9px] px-3 rounded-md border border-solid border-[#DFE6F0]"
											/>
										</div>
									</div>
									<div className="flex flex-col items-start self-stretch bg-white py-[15px] pr-5 rounded-[10px] border border-solid border-[#DFE6F0]">
										<div className="flex items-center mb-[1px] ml-5">
											<span className="text-gray-900 text-[15px] font-bold mr-56" >
												Foto Lokasi Usaha
											</span>
											<div className="flex flex-col shrink-0 items-start bg-slate-100 py-[5px] pl-3 pr-7 mr-16 rounded-md">
												<span className="text-slate-500 text-[11px] font-bold" >
													Belum diunggah
												</span>
											</div>
											<span className="text-slate-500 text-[11px] font-bold" >
												Tidak ada dokumen
											</span>
										</div>
										<span className="text-slate-500 text-[10px] mb-3.5 ml-5" >
											Wajib
										</span>
										<div className="flex items-center mb-[7px] ml-5">
											<span className="text-slate-500 text-[11px] mr-[171px]" >
												Status
											</span>
											<span className="text-slate-500 text-[11px]" >
												Komentar
											</span>
										</div>
										<div className="flex items-center self-stretch ml-5 gap-[22px]">
											<div className="flex flex-col shrink-0 items-start bg-slate-100 py-[9px] pl-3 pr-[52px] rounded-md border border-solid border-[#DFE6F0]">
												<span className="text-slate-600 text-xs" >
													Menunggu unggahan
												</span>
											</div>
											<input
												placeholder="Belum dapat diperiksa"
												value={input11}
												onChange={(event)=>onChangeInput11(event.target.value)}
												className="flex-1 self-stretch text-slate-500 bg-white text-xs py-[9px] px-3 rounded-md border border-solid border-[#DFE6F0]"
											/>
										</div>
									</div>
								</div>
								<div className="flex flex-col w-[338px] gap-[23px]">
									<div className="flex flex-col items-start self-stretch bg-white pt-5 rounded-[10px] border border-solid border-[#DFE6F0]">
										<span className="text-[#102B60] text-base font-bold mb-[23px] ml-5" >
											Aktivitas terbaru
										</span>
										<span className="text-slate-600 text-xs w-[200px] mb-[67px] ml-5" >
											10.05 · Surat Domisili: Kurang\n“Cap kelurahan tidak jelas”\n\n09.50 · NPWP: Lengkap\n09.45 · Pernyataan Usaha: Lengkap
										</span>
									</div>
									<div className="flex flex-col items-start self-stretch bg-white pt-[17px] rounded-[10px] border border-solid border-[#DFE6F0]">
										<span className="text-slate-500 text-xs mb-[15px] ml-5" >
											Status dokumen
										</span>
										<span className="text-gray-900 text-[13px] mb-3.5 ml-5" >
											Menunggu                 ▾
										</span>
										<div className="self-stretch bg-[#DFE6F0] h-[1px] mb-[17px] mx-3">
										</div>
										<span className="text-slate-700 text-xs mb-[22px] ml-[23px]" >
											Menunggu
										</span>
										<span className="text-slate-700 text-xs mb-[22px] ml-[23px]" >
											Lengkap
										</span>
										<div className="flex justify-between items-center self-stretch mb-[31px] ml-[23px] mr-[38px]">
											<span className="text-orange-800 text-xs" >
												Kurang
											</span>
											<span className="text-orange-800 text-xs font-bold" >
												✓
											</span>
										</div>
									</div>
								</div>
							</div>
							<div className="flex flex-col items-start self-stretch bg-white py-3.5 pr-5 rounded-[10px] border border-solid border-[#DFE6F0]">
								<span className="text-slate-500 text-xs mb-[34px] ml-5" >
									Setujui aktif setelah seluruh dokumen wajib dinyatakan Lengkap dan tidak ada dokumen berstatus Kurang.
								</span>
								<div className="flex items-center self-stretch mb-2.5 ml-5">
									<button className="flex flex-col shrink-0 items-start bg-red-700 text-left py-[11px] px-[46px] rounded-[7px] border-0"
										onClick={()=>navigate("/T06KonfirmasiPenolakan", { state: { applicationId: selectedApplication?.id } })}>
										<span className="text-white text-xs font-bold" >
											Tolak
										</span>
									</button>
									<div className="flex-1 self-stretch">
									</div>
									<button className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-11 mr-4 rounded-[7px] border border-solid border-[#DFE6F0]"
										onClick={()=>alert("Pressed!")}>
										<span className="text-slate-700 text-xs font-bold" >
											Simpan
										</span>
									</button>
									<button className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-[58px] mr-4 rounded-[7px] border-0"
										onClick={()=>navigate("/T11KonfirmasiPermintaanPerbaikan", { state: { applicationId: selectedApplication?.id } })}>
										<span className="text-white text-xs font-bold" >
											Minta perbaikan
										</span>
									</button>
									<button className="flex flex-col shrink-0 items-start bg-slate-200 text-left py-[11px] px-[90px] rounded-[7px] border border-solid border-[#DFE6F0]"
										onClick={()=>navigate("/T05KonfirmasiPersetujuan", { state: { applicationId: selectedApplication?.id } })}>
										<span className="text-slate-500 text-xs font-bold" >
											Setujui
										</span>
									</button>
								</div>
								<span className="text-slate-500 text-[10px] ml-5" >
									Perubahan belum dikirim ke Pelamar.
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}