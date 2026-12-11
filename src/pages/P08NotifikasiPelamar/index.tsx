import React, {useState} from "react";
import { Link } from "react-router-dom";
export default function P08NotifikasiPelamar() {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const [notificationFilter, setNotificationFilter] = useState<"Semua" | "Belum dibaca">("Semua");
	const [unread, setUnread] = useState([true, true, true, false, false, false]);
	const unreadCount = unread.filter(Boolean).length;
	const markRead = (index: number) => setUnread((current) => current.map((isUnread, item) => item === index ? false : isUnread));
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/zyvd05aa_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/m3hzjs2a_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-white py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/a4zzft16_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-slate-600 text-[13px] hover:text-blue-600">Riwayat pengajuan</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/mkwam7rz_expires_30_days.png"} 
								className="w-5 h-5 mr-3 rounded-lg object-fill"
							/>
							<Link to="/P08NotifikasiPelamar" className="text-blue-600 text-[13px] font-bold">Notifikasi</Link>
							<div className="flex-1 self-stretch">
							</div>
							<div className="flex flex-col shrink-0 items-start bg-blue-100 py-0.5 px-2 rounded-[5px]">
								<span className="text-blue-600 text-[11px] font-bold" >
									{unreadCount}
								</span>
							</div>
						</div>
						<span className="text-slate-500 text-[10px] font-bold mb-[13px]" >
							AKUN
						</span>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/7py6maqe_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[247px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/p4pqab1b_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/ertejkzk_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/logout" className="flex-1 self-stretch text-red-700 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Keluar</Link>
						</div>
					</div>
					<div className="flex flex-col bg-white w-[1192px] absolute top-0 right-[-32px] pt-4 gap-[15px]">
						<div className="flex items-center self-stretch mx-8">
							<span className="text-slate-600 text-sm" >
								Portal Pelamar
							</span>
							<div className="flex-1 self-stretch">
							</div>
							<Link to="/P05RiwayatPengajuan" className="flex shrink-0 items-center bg-[#F7F9FC] py-[11px] px-3 mr-[38px] gap-[11px] rounded-lg border border-solid border-[#DFE6F0]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/nudgguji_expires_30_days.png"} 
									className="w-5 h-5 rounded-lg object-fill"
								/>
								<span className="text-slate-500 text-xs" >
									Cari layanan / ID pengajuan
								</span>
							</Link>
							<Link to="/P08NotifikasiPelamar" className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/1mw88i2j_expires_30_days.png"} 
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
										BS
									</span>
								</Link>
								<div className="flex flex-col shrink-0 items-start mr-[100px] gap-0.5">
									<span className="text-gray-900 text-[13px] font-bold" >
										Budi Santoso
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
					<div className="flex flex-1 flex-col items-start pb-8 mt-28">
						<span className="text-slate-500 text-xs mb-[18px]" >
							Pelamar  /  Notifikasi
						</span>
						<div className="flex justify-between items-center self-stretch mb-[7px]">
							<span className="text-gray-900 text-[28px] font-bold" >
								Pusat notifikasi
							</span>
							<Link to="/P10PengaturanPelamar" className="bg-white text-blue-600 text-xs font-bold py-3 px-4 rounded-[7px] border border-solid border-[#DFE6F0]">Buka pengaturan</Link>
						</div>
						<span className="text-slate-500 text-sm mb-10" >
							Ikuti pembaruan dokumen dan hasil pemeriksaan Anda.
						</span>
						<span className="text-blue-700 text-xs mb-3">Demo lokal: status baca dan filter hanya tersimpan sementara di halaman ini.</span>
						<div className="flex flex-col items-start bg-white py-[19px] pl-5 pr-[506px] mb-[21px] rounded-[10px] border border-solid border-[#DFE6F0]">
							<div className="flex gap-4">
								{(["Semua", "Belum dibaca"] as const).map((filter) => <button key={filter} type="button" onClick={() => setNotificationFilter(filter)} className={`text-[13px] font-bold ${notificationFilter === filter ? "text-blue-600" : "text-slate-500"}`}>{filter} ({filter === "Semua" ? 6 : unreadCount})</button>)}
							</div>
						</div>
						<div className="flex items-center self-stretch mb-[27px] gap-6">
							<div className="flex-1 bg-white py-[3px] px-[1px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div style={{display: notificationFilter === "Belum dibaca" && !unread[0] ? "none" : "flex"}} className="flex flex-col items-start self-stretch bg-[#F4F8FF] py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-blue-600 text-sm font-bold" >
											●
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm font-bold mr-10" >
												Surat Domisili perlu perbaikan
											</span>
											<span className="text-slate-500 text-xs" >
												IU-2026-0142 · “Cap kelurahan tidak jelas”.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											Baru saja
										</span>
										<Link to="/P06DetailDanPerbaikanDokumen" onClick={() => markRead(0)} className="text-blue-600 text-[11px] font-bold">Buka →</Link>
									</div>
								</div>
								<div style={{display: notificationFilter === "Belum dibaca" && !unread[1] ? "none" : "flex"}} className="flex flex-col items-start self-stretch bg-[#F4F8FF] py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-blue-600 text-sm font-bold" >
											●
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm font-bold mr-[73px]" >
												Pengajuan Izin Usaha diterima
											</span>
											<span className="text-slate-500 text-xs" >
												IU-2026-0131 · Menunggu pemeriksaan Petugas.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											20 menit lalu
										</span>
										<Link to="/P12DetailMenungguPemeriksaan" onClick={() => markRead(1)} className="text-blue-600 text-[11px] font-bold">Buka →</Link>
									</div>
								</div>
								<div style={{display: notificationFilter === "Belum dibaca" && !unread[2] ? "none" : "flex"}} className="flex flex-col items-start self-stretch bg-[#F4F8FF] py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-blue-600 text-sm font-bold" >
											●
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm font-bold mr-[60px]" >
												Surat Keterangan telah lengkap
											</span>
											<span className="text-slate-500 text-xs" >
												SK-2026-0089 · Unduh hasil pemeriksaan Anda.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											1 jam lalu
										</span>
										<Link to="/P07PengajuanLengkap" onClick={() => markRead(2)} className="text-blue-600 text-[11px] font-bold">Buka →</Link>
									</div>
								</div>
								<div style={{display: notificationFilter === "Belum dibaca" && !unread[3] ? "none" : "flex"}} className="flex flex-col items-start self-stretch bg-white py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-slate-500 text-sm font-bold" >
											✓
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm mr-[89px]" >
												NPWP dinyatakan lengkap
											</span>
											<span className="text-slate-500 text-xs" >
												IU-2026-0142 · NPWP telah diperiksa Petugas.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											Kemarin
										</span>
										<Link to="/P06DetailDanPerbaikanDokumen" onClick={() => markRead(3)} className="text-blue-600 text-[11px] font-bold">Buka →</Link>
									</div>
								</div>
								<div style={{display: notificationFilter === "Belum dibaca" && !unread[4] ? "none" : "flex"}} className="flex flex-col items-start self-stretch bg-white py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-slate-500 text-sm font-bold" >
											✓
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm mr-[104px]" >
												Draft berhasil disimpan
											</span>
											<span className="text-slate-500 text-xs" >
												DRAFT-017 · Lanjutkan pengajuan kapan saja.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											Kemarin
										</span>
										<Link to="/P03FormPengajuanLengkap" onClick={() => markRead(4)} className="text-blue-600 text-[11px] font-bold">Buka →</Link>
									</div>
								</div>
								<div style={{display: notificationFilter === "Belum dibaca" && !unread[5] ? "none" : "flex"}} className="flex flex-col items-start self-stretch bg-white py-[13px] gap-3">
									<div className="flex items-center ml-5 gap-[21px]">
										<span className="text-slate-500 text-sm font-bold" >
											✓
										</span>
										<div className="flex flex-col shrink-0 items-start gap-1.5">
											<span className="text-gray-900 text-sm mr-[71px]" >
												Selamat datang di TALITI
											</span>
											<span className="text-slate-500 text-xs" >
												Lengkapi profil sebelum membuat pengajuan pertama.
											</span>
										</div>
									</div>
									<div className="flex justify-between items-center self-stretch mx-[51px]">
										<span className="text-slate-500 text-[10px]" >
											12 Nov 2026
										</span>
										<Link to="/P09ProfilPelamar" onClick={() => markRead(5)} className="text-blue-600 text-[11px] font-bold">Buka →</Link>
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
								<Link to="/P10PengaturanPelamar" className="flex flex-col items-center self-stretch bg-white text-left py-[11px] rounded-[7px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-700 text-xs font-bold" >
										Buka pengaturan
									</span>
								</Link>
							</div>
						</div>
						<span className="text-slate-500 text-[11px]" >
							Menampilkan {notificationFilter === "Semua" ? 6 : unreadCount} notifikasi · Demo lokal · Semua waktu dalam WIB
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
							<span className="text-blue-600 text-[11px] font-bold" >
								{unreadCount} baru
							</span>
						</div>
						<div className="self-stretch bg-slate-200 h-[1px] mb-[15px]">
						</div>
						<div className="flex items-center mb-[7px] ml-[18px] gap-3.5">
							<span className="text-blue-600 text-[11px]" >
								●
							</span>
							<span className="text-gray-900 text-xs font-bold" >
								Surat Domisili perlu perbaikan
							</span>
						</div>
						<span className="text-slate-500 text-[11px] mb-[19px] ml-10" >
							IU-2026-0142 · “Cap kelurahan tidak jelas”.
						</span>
						<span className="text-slate-500 text-[10px] mb-[21px] ml-10" >
							Baru saja
						</span>
						<div className="flex items-center mb-[7px] ml-[18px] gap-3.5">
							<span className="text-blue-600 text-[11px]" >
								●
							</span>
							<span className="text-gray-900 text-xs font-bold" >
								Pengajuan Izin Usaha diterima
							</span>
						</div>
						<span className="text-slate-500 text-[11px] mb-[19px] ml-10" >
							IU-2026-0131 · Menunggu pemeriksaan Petugas.
						</span>
						<span className="text-slate-500 text-[10px] mb-[21px] ml-10" >
							Hari ini
						</span>
						<div className="flex items-center mb-[7px] ml-[18px] gap-3.5">
							<span className="text-blue-600 text-[11px]" >
								●
							</span>
							<span className="text-gray-900 text-xs font-bold" >
								Surat Keterangan telah lengkap
							</span>
						</div>
						<span className="text-slate-500 text-[11px] mb-[19px] ml-10" >
							SK-2026-0089 · Unduh hasil pemeriksaan Anda.
						</span>
						<span className="text-slate-500 text-[10px] mb-[18px] ml-10" >
							Hari ini
						</span>
						<button type="button" className="flex flex-col items-center self-stretch bg-white text-left py-[11px] mx-[17px] rounded-[7px] border border-solid border-[#DFE6F0]" onClick={() => setNotificationFilter("Semua")}>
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