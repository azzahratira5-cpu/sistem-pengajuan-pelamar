import React, {useState} from "react";
import { Link } from "react-router-dom";
export default function P12DetailMenungguPemeriksaan() {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const [localMessage, setLocalMessage] = useState("");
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/iwjtnacv_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/g3u0v6be_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/yxv8vhyk_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-blue-600 text-[13px] font-bold">Riwayat pengajuan</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/zihkk585_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/7vwl9vwl_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[247px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/c5dcdsj5_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/b5c2zl50_expires_30_days.png"} 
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/8f5qi6cc_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari layanan / ID pengajuan
									</span>
								</Link>
								<Link to="/P08NotifikasiPelamar" className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/3nwsmcs9_expires_30_days.png"} 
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
						<div className="flex flex-col items-start self-stretch pb-[18px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Pelamar  /  Riwayat pengajuan  /  Detail
							</span>
							<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
								Menunggu pemeriksaan
							</span>
							<span className="text-slate-500 text-sm mb-[41px]" >
								IU-2026-0131 · Izin Usaha · Diajukan 12 November 2026
							</span>
							<div className="flex flex-col items-start self-stretch bg-amber-50 pt-[19px] mb-[23px] rounded-[10px] border border-solid border-amber-200">
								<span className="text-amber-800 text-lg font-bold mb-[13px] ml-[22px]" >
									Pengajuan Anda sudah diterima
								</span>
								<span className="text-amber-800 text-[13px] mb-9 ml-[22px]" >
									Petugas akan memeriksa dokumen Anda. Perubahan dikunci selama pengajuan berada dalam antrean.
								</span>
							</div>
							<div className="flex flex-col items-start self-stretch bg-white pt-[18px] mb-6 rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex items-start mb-1.5 ml-[22px]">
									<span className="text-[#102B60] text-lg font-bold mr-[602px]" >
										Budi Santoso
									</span>
									<span className="text-slate-500 text-[13px] mt-3" >
										Dikirim 12 Nov 2026, 09.10 WIB
									</span>
								</div>
								<span className="text-slate-600 text-[13px] mb-[35px] ml-[22px]" >
									Izin Usaha · 5 dokumen diunggah
								</span>
							</div>
							<div className="flex flex-col items-start self-stretch bg-white pt-[19px] pr-[93px] mb-8 rounded-[10px] border border-solid border-[#DFE6F0]">
								<span className="text-[#102B60] text-[17px] font-bold mb-8 ml-[22px]" >
									Dokumen pengajuan
								</span>
								<div className="flex items-center self-stretch mb-[33px] ml-[22px]">
									<span className="text-slate-700 text-[13px]" >
										Fotokopi KTP
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-xs mr-[244px]" >
										Menunggu pemeriksaan
									</span>
									<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => setLocalMessage("Demo lokal: lampiran sumber tidak tersedia untuk dibuka atau diunduh.")}>Lihat / Unduh</button>
								</div>
								<div className="flex items-center self-stretch mb-[33px] ml-[22px]">
									<span className="text-slate-700 text-[13px]" >
										NPWP
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-xs mr-[244px]" >
										Menunggu pemeriksaan
									</span>
									<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => setLocalMessage("Demo lokal: lampiran sumber tidak tersedia untuk dibuka atau diunduh.")}>Lihat / Unduh</button>
								</div>
								<div className="flex items-center self-stretch mb-[33px] ml-[22px]">
									<span className="text-slate-700 text-[13px]" >
										Surat Domisili
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-xs mr-[244px]" >
										Menunggu pemeriksaan
									</span>
									<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => setLocalMessage("Demo lokal: lampiran sumber tidak tersedia untuk dibuka atau diunduh.")}>Lihat / Unduh</button>
								</div>
								<div className="flex items-center self-stretch mb-[33px] ml-[22px]">
									<span className="text-slate-700 text-[13px]" >
										Surat Pernyataan Usaha
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-xs mr-[244px]" >
										Menunggu pemeriksaan
									</span>
									<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => setLocalMessage("Demo lokal: lampiran sumber tidak tersedia untuk dibuka atau diunduh.")}>Lihat / Unduh</button>
								</div>
								<div className="flex items-center self-stretch mb-[50px] ml-[22px]">
									<span className="text-slate-700 text-[13px]" >
										Foto Lokasi Usaha
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-xs mr-[244px]" >
										Menunggu pemeriksaan
									</span>
									<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => setLocalMessage("Demo lokal: lampiran sumber tidak tersedia untuk dibuka atau diunduh.")}>Lihat / Unduh</button>
								</div>
							</div>
							<div className="flex justify-between items-center self-stretch mb-[21px]">
								<Link to="/P05RiwayatPengajuan" className="flex flex-col shrink-0 items-start bg-white text-left py-3 px-[37px] rounded-[7px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-700 text-xs font-bold" >
										← Kembali ke riwayat
									</span>
								</Link>
								<Link to="/P08NotifikasiPelamar" className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-3 px-[46px] rounded-[7px] border-0">
									<span className="text-white text-xs font-bold" >
										Buka pusat notifikasi
									</span>
								</Link>
							</div>
							{localMessage && <p className="mb-3 text-xs text-blue-700" role="status">{localMessage}</p>}
							<span className="text-slate-500 text-xs" >
								Anda akan menerima notifikasi setelah pemeriksaan dimulai.
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}