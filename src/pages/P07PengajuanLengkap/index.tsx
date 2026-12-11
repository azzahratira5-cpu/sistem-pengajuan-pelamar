import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export default () => {
	const navigate = useNavigate();
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/l4lpodoq_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/t4n6zlf9_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/nas6erkf_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<span className="text-blue-600 text-[13px] font-bold" >
								Riwayat pengajuan
							</span>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/6b9g32ls_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/mg10w2wb_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[247px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/rak7obv9_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/r0rnmjaz_expires_30_days.png"} 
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
								<div className="flex shrink-0 items-center bg-[#F7F9FC] py-[11px] px-3 mr-[38px] gap-[11px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/mxveiso7_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari layanan / ID pengajuan
									</span>
								</div>
								<div className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/l5z7p8qu_expires_30_days.png"} 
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
										onClick={()=>navigate("/P09ProfilPelamar")}>
										<span className="text-blue-600 text-xs font-bold" >
											BS
										</span>
									</button>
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
						<div className="flex flex-col items-start self-stretch pb-16 mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Pelamar  /  Riwayat pengajuan
							</span>
							<div className="flex justify-between items-start self-stretch mb-[7px] mr-12">
								<span className="text-gray-900 text-[28px] font-bold" >
									Pengajuan selesai
								</span>
								<button className="flex flex-col shrink-0 items-start bg-green-100 text-left py-[5px] px-3 rounded-md border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-green-800 text-[11px] font-bold" >
										Lengkap
									</span>
								</button>
							</div>
							<span className="text-slate-500 text-sm mb-[42px]" >
								SK-2026-0089 · Surat Keterangan · Diajukan 14 November 2026
							</span>
							<div className="flex justify-between items-start self-stretch bg-green-50 px-[22px] mb-[25px] rounded-[10px] border border-solid border-green-200">
								<div className="flex flex-col shrink-0 items-start mt-[21px] mb-[33px] gap-[9px]">
									<span className="text-green-800 text-[19px] font-bold mr-[181px]" >
										✓  Pengajuan Anda telah lengkap
									</span>
									<span className="text-green-800 text-[13px]" >
										Seluruh dokumen disetujui Petugas. Hasil pemeriksaan tersedia untuk diunduh.
									</span>
								</div>
								<button className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[37px] mt-[33px] rounded-[7px] border border-solid border-[#DFE6F0]"
									onClick={()=>alert("Pressed!")}>
									<span className="text-slate-700 text-xs font-bold" >
										Unduh bukti ↓
									</span>
								</button>
							</div>
							<div className="flex flex-col items-start self-stretch bg-white pt-[18px] pr-[114px] mb-[25px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<span className="text-[#102B60] text-lg font-bold mb-[17px] ml-[22px]" >
									Surat Keterangan
								</span>
								<div className="flex justify-between items-center self-stretch mb-[47px] ml-[22px]">
									<span className="text-slate-600 text-xs w-[99px]" >
										Nomor pengajuan\nSK-2026-0089
									</span>
									<span className="text-slate-600 text-xs w-20" >
										Nama Pelamar\nBudi Santoso
									</span>
									<span className="text-slate-600 text-xs w-[78px]" >
										Diperiksa oleh\nRina Novita
									</span>
									<span className="text-slate-600 text-xs w-[107px]" >
										Selesai\n16 Nov 2026, 14.30
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch mb-8 gap-6">
								<div className="flex flex-1 flex-col items-start bg-white pt-5 pr-[60px] rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-gray-900 text-[17px] font-bold mb-8 ml-[22px]" >
										Checklist dokumen · 3/3 lengkap
									</span>
									<div className="flex items-center self-stretch mb-[47px] ml-[22px]">
										<span className="text-gray-900 text-sm" >
											Fotokopi KTP
										</span>
										<div className="flex-1 self-stretch">
										</div>
										<button className="flex flex-col shrink-0 items-start bg-green-100 text-left py-[5px] px-3 mr-[99px] rounded-md border-0"
											onClick={()=>alert("Pressed!")}>
											<span className="text-green-800 text-[11px] font-bold" >
												Lengkap
											</span>
										</button>
										<span className="text-blue-600 text-xs font-bold" >
											Lihat   ↓ Unduh
										</span>
									</div>
									<div className="flex items-center self-stretch mb-[47px] ml-[22px]">
										<span className="text-gray-900 text-sm" >
											Kartu Keluarga
										</span>
										<div className="flex-1 self-stretch">
										</div>
										<button className="flex flex-col shrink-0 items-start bg-green-100 text-left py-[5px] px-3 mr-[99px] rounded-md border-0"
											onClick={()=>alert("Pressed!")}>
											<span className="text-green-800 text-[11px] font-bold" >
												Lengkap
											</span>
										</button>
										<span className="text-blue-600 text-xs font-bold" >
											Lihat   ↓ Unduh
										</span>
									</div>
									<div className="flex items-center self-stretch mb-16 ml-[22px]">
										<span className="text-gray-900 text-sm" >
											Surat Pengantar
										</span>
										<div className="flex-1 self-stretch">
										</div>
										<button className="flex flex-col shrink-0 items-start bg-green-100 text-left py-[5px] px-3 mr-[99px] rounded-md border-0"
											onClick={()=>alert("Pressed!")}>
											<span className="text-green-800 text-[11px] font-bold" >
												Lengkap
											</span>
										</button>
										<span className="text-blue-600 text-xs font-bold" >
											Lihat   ↓ Unduh
										</span>
									</div>
								</div>
								<div className="flex flex-col shrink-0 items-start bg-white pt-5 pl-[22px] pr-[223px] rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-gray-900 text-[17px] font-bold mb-[34px]" >
										Riwayat aktivitas
									</span>
									<span className="text-slate-500 text-[11px] mb-[7px]" >
										16 Nov · 14.30
									</span>
									<span className="text-green-800 text-xs mb-[29px]" >
										✓  Pengajuan dinyatakan lengkap
									</span>
									<span className="text-slate-500 text-[11px] mb-[7px]" >
										15 Nov · 10.05
									</span>
									<span className="text-green-800 text-xs mb-[29px]" >
										✓  Pemeriksaan oleh Rina Novita
									</span>
									<span className="text-slate-500 text-[11px] mb-[7px]" >
										14 Nov · 09.12
									</span>
									<span className="text-green-800 text-xs mb-14" >
										✓  Pengajuan berhasil dikirim
									</span>
								</div>
							</div>
							<div className="flex justify-between items-center self-stretch">
								<button className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[33px] rounded-[7px] border border-solid border-[#DFE6F0]"
									onClick={()=>navigate("/P05RiwayatPengajuan")}>
									<span className="text-slate-700 text-xs font-bold" >
										← Kembali ke riwayat
									</span>
								</button>
								<button className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-[39px] rounded-[7px] border-0"
									onClick={()=>navigate("/P02KatalogLayanan")}>
									<span className="text-white text-xs font-bold" >
										Ajukan layanan lain
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}