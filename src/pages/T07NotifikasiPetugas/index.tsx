import React, {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
export default () => {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const [notificationFilter, setNotificationFilter] = useState<"all" | "unread">("all");
	const [unread, setUnread] = useState([true, true, true, false, false, false]);
	const navigate = useNavigate();

	function toggleRead(index: number) {
		setUnread((current) => current.map((isUnread, itemIndex) => itemIndex === index ? !isUnread : isUnread));
	}

	function markAllRead() {
		setUnread((current) => current.map(() => false));
	}

	function openNotification() {
		navigate("/T02AntreanPengajuan");
	}
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#F7F8FB] pr-8 overflow-hidden">
				<div className="flex items-start self-stretch relative">
					<div className="flex flex-col items-start bg-white w-[248px] py-[29px] px-4 mr-8">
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/ofbym54x_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T01DashboardPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/lky4jyrp_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T02AntreanPengajuan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Pengajuan masuk</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 p-[13px] mb-[53px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/nntgudq8_expires_30_days.png"} 
								className="w-5 h-5 mr-3 rounded-lg object-fill"
							/>
							<span className="text-blue-600 text-[13px] font-bold" >
								Notifikasi
							</span>
							<div className="flex-1 self-stretch">
							</div>
							<div className="flex flex-col shrink-0 items-start bg-blue-100 py-0.5 px-2 rounded-[5px]">
								<span className="text-blue-600 text-[11px] font-bold" >
									{unread.filter(Boolean).length}
								</span>
							</div>
						</div>
						<span className="text-slate-500 text-[10px] font-bold mb-[13px]" >
							AKUN
						</span>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/h1xcwogx_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T08ProfilPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[302px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/mielyect_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/p8zbrj12_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/logout" className="flex-1 self-stretch text-red-700 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Keluar</Link>
						</div>
					</div>
					<div className="flex flex-col bg-white w-[1192px] absolute top-0 right-[-32px] pt-4 gap-[15px]">
						<div className="flex items-center self-stretch mx-8">
							<span className="text-slate-600 text-sm" >
								Ruang kerja Petugas
							</span>
							<div className="flex-1 self-stretch">
							</div>
							<div className="flex shrink-0 items-center bg-[#F7F9FC] py-[11px] px-3 mr-[38px] gap-[11px] rounded-lg border border-solid border-[#DFE6F0]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/yi7jk262_expires_30_days.png"} 
									className="w-5 h-5 rounded-lg object-fill"
								/>
								<span className="text-slate-500 text-xs" >
									Cari nama / ID pengajuan
								</span>
							</div>
							<div className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/jnbbhi64_expires_30_days.png"} 
									className="w-5 h-5 mr-[7px] rounded-lg object-fill"
								/>
								<span className="text-slate-600 text-[11px] mr-[17px]" >
									Notifikasi
								</span>
								<div className="bg-red-600 w-[7px] h-[7px] rounded">
								</div>
							</div>
							<div className="flex shrink-0 items-center bg-white py-[3px] rounded-lg">
								<Link to="/T08ProfilPetugas" className="flex flex-col shrink-0 items-start bg-blue-100 text-left py-2.5 px-[9px] mr-3 rounded-[10px] border-0">
									<span className="text-blue-600 text-xs font-bold" >
										RN
									</span>
								</Link>
								<div className="flex flex-col shrink-0 items-start mr-[92px] gap-0.5">
									<span className="text-gray-900 text-[13px] font-bold mr-5" >
										Rina Novita
									</span>
									<span className="text-slate-500 text-[11px]" >
										Petugas verifikasi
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
					<div className="flex flex-1 flex-col items-start pb-8 mt-28">
						<span className="text-slate-500 text-xs mb-[18px]" >
							Petugas  /  Notifikasi
						</span>
						<div className="flex justify-between items-center self-stretch mb-[7px]">
							<span className="text-gray-900 text-[28px] font-bold" >
								Pusat notifikasi
							</span>
							<button type="button" onClick={markAllRead} className="bg-white px-3 h-10 text-xs font-semibold text-blue-600 rounded-[7px] border border-solid border-[#DFE6F0]">
								Tandai semua dibaca
							</button>
						</div>
						<span className="text-slate-500 text-sm mb-10" >
							Pengajuan baru, dokumen revisi, dan informasi penugasan untuk Anda.
						</span>
						<div className="flex items-center bg-white p-1 mb-[21px] rounded-[10px] border border-solid border-[#DFE6F0]" role="group" aria-label="Filter notifikasi">
							<button type="button" aria-pressed={notificationFilter === "all"} onClick={() => setNotificationFilter("all")} className={`px-4 py-3 text-[13px] font-bold rounded-md ${notificationFilter === "all" ? "text-blue-600 bg-blue-50" : "text-slate-500"}`}>
								Semua (6)
							</button>
							<button type="button" aria-pressed={notificationFilter === "unread"} onClick={() => setNotificationFilter("unread")} className={`px-4 py-3 text-[13px] font-bold rounded-md ${notificationFilter === "unread" ? "text-blue-600 bg-blue-50" : "text-slate-500"}`}>
								Belum dibaca ({unread.filter(Boolean).length})
							</button>
						</div>
						<div className="flex items-center self-stretch mb-[27px] gap-6">
							<div className="flex-1 bg-white py-[3px] px-[1px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<p role="status" style={{ display: notificationFilter === "unread" && !unread.some(Boolean) ? "block" : "none" }} className="p-5 text-slate-500 text-sm">
									Tidak ada notifikasi belum dibaca.
								</p>
								<div style={{ display: notificationFilter === "unread" && !unread[0] ? "none" : "flex" }} className="flex flex-col items-start self-stretch bg-[#F4F8FF] py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-blue-600 text-sm font-bold" >
											{unread[0] ? "●" : "✓"}
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm font-bold mr-[158px]" >
												Dokumen revisi masuk
											</span>
											<span className="text-slate-500 text-xs" >
												IU-2026-0142 · Budi mengunggah ulang Surat Domisili.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											Baru saja
										</span>
										<div className="flex items-center gap-4">
										<button type="button" className="text-blue-600 text-[11px] font-bold" onClick={openNotification}>
											Buka →
										</button>
										<button type="button" className="text-slate-500 text-[10px]" onClick={() => toggleRead(0)}>{unread[0] ? "Tandai dibaca" : "Tandai belum dibaca"}</button>
										</div>
									</div>
								</div>
								<div style={{ display: notificationFilter === "unread" && !unread[1] ? "none" : "flex" }} className="flex flex-col items-start self-stretch bg-[#F4F8FF] py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-blue-600 text-sm font-bold" >
											{unread[1] ? "●" : "✓"}
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm font-bold mr-5" >
												Pengajuan baru dari Dewi Lestari
											</span>
											<span className="text-slate-500 text-xs" >
												SK-2026-0092 · 3 dokumen siap diperiksa.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											20 menit lalu
										</span>
										<div className="flex items-center gap-4">
										<button type="button" className="text-blue-600 text-[11px] font-bold" onClick={openNotification}>
											Buka →
										</button>
										<button type="button" className="text-slate-500 text-[10px]" onClick={() => toggleRead(1)}>{unread[1] ? "Tandai dibaca" : "Tandai belum dibaca"}</button>
										</div>
									</div>
								</div>
								<div style={{ display: notificationFilter === "unread" && !unread[2] ? "none" : "flex" }} className="flex flex-col items-start self-stretch bg-[#F4F8FF] py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-blue-600 text-sm font-bold" >
											{unread[2] ? "●" : "✓"}
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm font-bold mr-[73px]" >
												Pengajuan baru dari Andi Wijaya
											</span>
											<span className="text-slate-500 text-xs" >
												IU-2026-0137 · Izin Usaha menunggu pemeriksaan.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											1 jam lalu
										</span>
										<div className="flex items-center gap-4">
										<button type="button" className="text-blue-600 text-[11px] font-bold" onClick={openNotification}>
											Buka →
										</button>
										<button type="button" className="text-slate-500 text-[10px]" onClick={() => toggleRead(2)}>{unread[2] ? "Tandai dibaca" : "Tandai belum dibaca"}</button>
										</div>
									</div>
								</div>
								<div style={{ display: notificationFilter === "unread" && !unread[3] ? "none" : "flex" }} className="flex flex-col items-start self-stretch bg-white py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-slate-500 text-sm font-bold" >
											✓
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm mr-[134px]" >
												Keputusan berhasil dikirim
											</span>
											<span className="text-slate-500 text-xs" >
												SK-2026-0090 · Seluruh dokumen dinyatakan lengkap.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											Kemarin
										</span>
										<div className="flex items-center gap-4">
										<button type="button" className="text-blue-600 text-[11px] font-bold" onClick={openNotification}>
											Buka →
										</button>
										<button type="button" className="text-slate-500 text-[10px]" onClick={() => toggleRead(3)}>{unread[3] ? "Tandai dibaca" : "Tandai belum dibaca"}</button>
										</div>
									</div>
								</div>
								<div style={{ display: notificationFilter === "unread" && !unread[4] ? "none" : "flex" }} className="flex flex-col items-start self-stretch bg-white py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-slate-500 text-sm font-bold" >
											✓
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm" >
												Pembaruan dokumen Siti Aminah
											</span>
											<span className="text-slate-500 text-xs mr-[25px]" >
												Berkas pengantar telah dilengkapi.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											Kemarin
										</span>
										<div className="flex items-center gap-4">
										<button type="button" className="text-blue-600 text-[11px] font-bold" onClick={openNotification}>
											Buka →
										</button>
										<button type="button" className="text-slate-500 text-[10px]" onClick={() => toggleRead(4)}>{unread[4] ? "Tandai dibaca" : "Tandai belum dibaca"}</button>
										</div>
									</div>
								</div>
								<div style={{ display: notificationFilter === "unread" && !unread[5] ? "none" : "flex" }} className="flex flex-col items-start self-stretch bg-white py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-slate-500 text-sm font-bold" >
											✓
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm mr-14" >
												Pengaturan notifikasi diperbarui
											</span>
											<span className="text-slate-500 text-xs" >
												Preferensi email dan browser berhasil disimpan.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											12 Nov 2026
										</span>
										<div className="flex items-center gap-4">
										<button type="button" className="text-blue-600 text-[11px] font-bold" onClick={openNotification}>
											Buka →
										</button>
										<button type="button" className="text-slate-500 text-[10px]" onClick={() => toggleRead(5)}>{unread[5] ? "Tandai dibaca" : "Tandai belum dibaca"}</button>
										</div>
									</div>
								</div>
							</div>
							<div className="flex flex-col items-start bg-blue-50 w-[380px] p-5 rounded-[10px] border border-solid border-blue-200">
								<span className="text-[#102B60] text-base font-bold mb-4" >
									Notifikasi sesuai kebutuhan
								</span>
								<span className="text-slate-600 text-[13px] w-[326px] mb-[15px]" >
									Atur pembaruan yang ingin diterima melalui email dan browser.
								</span>
								<button className="flex flex-col items-center self-stretch bg-white text-left py-[11px] rounded-[7px] border border-solid border-[#DFE6F0]"
									onClick={() => navigate("/T09PengaturanPetugas")}>
									<span className="text-slate-700 text-xs font-bold" >
										Buka pengaturan
									</span>
								</button>
							</div>
						</div>
						<span className="text-slate-500 text-[11px]" >
							Menampilkan {notificationFilter === "all" ? 6 : unread.filter(Boolean).length} notifikasi · Semua waktu dalam WIB
						</span>
					</div>
					<div className="flex flex-col items-start bg-white w-[400px] absolute top-[73px] right-[1px] py-[18px] rounded-xl border border-solid border-[#DFE6F0]" 
						style={{
							boxShadow: "0px 8px 24px #0F1E3A1C"
						}}>
						<div className="flex justify-between items-center self-stretch mb-[17px] ml-[18px] mr-[46px]">
							<span className="text-gray-900 text-base font-bold" >
								Notifikasi
							</span>
							<button type="button" className="text-blue-600 text-[11px] font-bold" onClick={markAllRead}>{unread.filter(Boolean).length} baru · tandai dibaca</button>
						</div>
						<div className="self-stretch bg-slate-200 h-[1px] mb-[15px]">
						</div>
						<div className="flex items-center mb-[7px] ml-[18px] gap-3.5">
							<span className="text-blue-600 text-[11px]" >
								●
							</span>
							<span className="text-gray-900 text-xs font-bold" >
								Dokumen revisi masuk
							</span>
						</div>
						<span className="text-slate-500 text-[11px] mb-[19px] ml-10" >
							IU-2026-0142 · Budi mengunggah ulang Surat Domisili.
						</span>
						<span className="text-slate-500 text-[10px] mb-[21px] ml-10" >
							Baru saja
						</span>
						<div className="flex items-center mb-[7px] ml-[18px] gap-3.5">
							<span className="text-blue-600 text-[11px]" >
								●
							</span>
							<span className="text-gray-900 text-xs font-bold" >
								Pengajuan baru dari Dewi Lestari
							</span>
						</div>
						<span className="text-slate-500 text-[11px] mb-[19px] ml-10" >
							SK-2026-0092 · 3 dokumen siap diperiksa.
						</span>
						<span className="text-slate-500 text-[10px] mb-[21px] ml-10" >
							Hari ini
						</span>
						<div className="flex items-center mb-[7px] ml-[18px] gap-3.5">
							<span className="text-blue-600 text-[11px]" >
								●
							</span>
							<span className="text-gray-900 text-xs font-bold" >
								Pengajuan baru dari Andi Wijaya
							</span>
						</div>
						<span className="text-slate-500 text-[11px] mb-[19px] ml-10" >
							IU-2026-0137 · Izin Usaha menunggu pemeriksaan.
						</span>
						<span className="text-slate-500 text-[10px] mb-[18px] ml-10" >
							Hari ini
						</span>
						<button className="flex flex-col items-center self-stretch bg-white text-left py-[11px] mx-[17px] rounded-[7px] border border-solid border-[#DFE6F0]"
							onClick={() => setNotificationFilter("all")}>
							<span className="text-slate-700 text-xs font-bold" >
								Lihat semua notifikasi →
							</span>
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}