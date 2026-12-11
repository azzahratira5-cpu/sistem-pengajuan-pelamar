import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { Link } from "react-router-dom";
import { useApplications } from "../../data/applicationStore";
export default () => {
	const { user, logout } = useAuth();
	const navigate = useNavigate();
	const applications = useApplications().filter((application) => !user || application.applicantEmail === user.email);
	const correction = applications.find((application) => application.status === "Kurang");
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
						<div className="flex items-center self-stretch bg-blue-50 mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/o7rxac34_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] font-bold py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/9y1rexrc_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-white py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/cqbktx0y_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-slate-600 text-[13px] hover:text-blue-600">Riwayat pengajuan</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/o7jdnp4r_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/rv45hvpb_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[247px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/18mkon0f_expires_30_days.png"} 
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
						<button type="button" onClick={()=>{logout(); navigate("/");}} className="flex items-center self-stretch bg-white text-left rounded-lg hover:bg-slate-50">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/56kplr8h_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<span className="flex-1 self-stretch text-red-700 text-[13px] py-[13px] mr-1">Keluar</span>
						</button>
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/6watxj7m_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari layanan / ID pengajuan
									</span>
								</div>
								<div className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/hhmz19py_expires_30_days.png"} 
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
						<div className="flex flex-col items-start self-stretch pb-[35px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Pelamar  /  Dashboard
							</span>
							<div className="flex justify-between items-center self-stretch mb-[7px]">
								<span className="text-gray-900 text-[28px] font-bold" >
									Selamat datang, {user?.name ?? "Pelamar"}
								</span>
								<button type="button" className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-8 rounded-[7px] border-0"
									onClick={()=>navigate("/P02KatalogLayanan")}>
									<span className="text-white text-xs font-bold" >
										+ Pengajuan baru
									</span>
								</button>
							</div>
							<span className="text-slate-500 text-sm mb-10" >
								Kelola persyaratan dan pantau seluruh pengajuan Anda.
							</span>
							<div className="flex items-center self-stretch mb-[22px] gap-[21px]">
								<div className="flex flex-1 flex-col items-start bg-white py-3.5 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs mb-2.5 ml-5" >
										Total pengajuan
									</span>
									<span className="text-gray-900 text-[29px] font-bold mb-0.5 ml-5" >
										{applications.length}
									</span>
									<span className="text-slate-500 text-[11px] ml-5" >
										Semua layanan
									</span>
								</div>
								<div className="flex flex-1 flex-col items-start bg-white py-3.5 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs mb-2.5 ml-5" >
										Menunggu pemeriksaan
									</span>
									<span className="text-gray-900 text-[29px] font-bold mb-0.5 ml-5" >
										{applications.filter((application) => application.status === "Menunggu").length}
									</span>
									<span className="text-slate-500 text-[11px] ml-5" >
										Dalam antrean petugas
									</span>
								</div>
								<div className="flex flex-1 flex-col items-start bg-white py-3.5 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs mb-2.5 ml-5" >
										Perlu perbaikan
									</span>
									<span className="text-gray-900 text-[29px] font-bold mb-0.5 ml-5" >
										{applications.filter((application) => application.status === "Kurang").length}
									</span>
									<span className="text-slate-500 text-[11px] ml-5" >
										Ada catatan untuk Anda
									</span>
								</div>
								<div className="flex flex-1 flex-col items-start bg-white py-3.5 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs mb-2.5 ml-5" >
										Pengajuan lengkap
									</span>
									<span className="text-gray-900 text-[29px] font-bold mb-0.5 ml-5" >
										{applications.filter((application) => application.status === "Lengkap").length}
									</span>
									<span className="text-slate-500 text-[11px] ml-5" >
										Seluruh dokumen disetujui
									</span>
								</div>
							</div>
							{correction && <div className="flex justify-between items-center self-stretch bg-orange-50 py-[15px] px-5 mb-[31px] rounded-[10px] border border-solid border-orange-200">
								<div className="flex flex-col shrink-0 items-start gap-2">
									<span className="text-orange-800 text-sm font-bold mr-[186px]" >
										Ada dokumen yang perlu diperbaiki
									</span>
									<span className="text-orange-800 text-xs" >
										{correction.service} · {correction.id} — Permohonan memerlukan perbaikan dokumen.
									</span>
								</div>
								<button type="button" className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[29px] rounded-[7px] border border-solid border-[#DFE6F0]"
									onClick={()=>navigate("/P06DetailDanPerbaikanDokumen", { state: { applicationId: correction.id } })}>
									<span className="text-slate-700 text-xs font-bold" >
										Perbaiki sekarang →
									</span>
								</button>
							</div>}
							<div className="flex justify-between items-center self-stretch mb-[15px] mr-[23px]">
								<span className="text-gray-900 text-lg font-bold" >
									Layanan tersedia
								</span>
								<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={()=>navigate("/P02KatalogLayanan")}>
									Lihat semua layanan →
								</button>
							</div>
							<div className="flex items-center self-stretch mb-[33px] gap-5">
								<div className="flex flex-1 flex-col items-start bg-white py-[18px] rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-[#102B60] text-lg font-bold mb-2 ml-[22px]" >
										KK
									</span>
									<span className="text-slate-500 text-xs mb-[11px] ml-[22px]" >
										2 Checklist
									</span>
									<span className="text-slate-500 text-xs mb-[1px] ml-[22px]" >
										Persyaratan pembuatan atau perubahan KK.
									</span>
									<div className="flex flex-col items-end self-stretch">
										<button type="button" className="flex flex-col items-start bg-blue-600 text-left py-[11px] px-[34px] mr-[22px] rounded-[7px] border-0"
											onClick={()=>navigate("/P03FormPengajuanLengkap", { state: { service: "KK" } })}>
											<span className="text-white text-xs font-bold" >
												Ajukan
											</span>
										</button>
									</div>
								</div>
								<div className="flex flex-1 flex-col items-start bg-white py-[18px] rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-[#102B60] text-lg font-bold mb-2 ml-[22px]" >
										KIA
									</span>
									<span className="text-slate-500 text-xs mb-[11px] ml-[22px]" >
										4 Checklist
									</span>
									<span className="text-slate-500 text-xs mb-[1px] ml-[22px]" >
										Persyaratan penerbitan Kartu Identitas Anak.
									</span>
									<div className="flex flex-col items-end self-stretch">
										<button type="button" className="flex flex-col items-start bg-blue-600 text-left py-[11px] px-[34px] mr-[22px] rounded-[7px] border-0"
											onClick={()=>navigate("/P03FormPengajuanLengkap", { state: { service: "KIA" } })}>
											<span className="text-white text-xs font-bold" >
												Ajukan
											</span>
										</button>
									</div>
								</div>
							</div>
							<span className="text-gray-900 text-lg font-bold mb-[15px]" >
								Pengajuan terbaru
							</span>
							<div className="self-stretch bg-white pt-4 rounded-[10px] border border-solid border-[#DFE6F0]">
								{applications.slice().reverse().slice(0, 3).map((application) => (
									<div key={application.id} className="flex items-start self-stretch mb-[25px] mx-[22px]">
										<div className="flex flex-col shrink-0 items-start gap-2">
											<span className="text-gray-900 text-sm font-bold">{application.service}</span>
											<span className="text-slate-500 text-[11px]">{application.id}</span>
										</div>
										<div className="flex-1 self-stretch" />
										<span className="mt-1.5 mr-8 text-amber-800 text-[11px] font-bold">{application.status}</span>
										<button type="button" className="text-blue-600 text-xs font-bold" onClick={() => navigate(application.status === "Kurang" ? "/P06DetailDanPerbaikanDokumen" : application.status === "Lengkap" ? "/P07PengajuanLengkap" : application.status === "Ditolak" ? "/P13DetailPengajuanDitolak" : "/P12DetailMenungguPemeriksaan", { state: { applicationId: application.id } })}>
											Lihat detail →
										</button>
									</div>
								))}
								{applications.length === 0 && <p className="p-5 text-sm text-slate-500">Belum ada permohonan tersimpan.</p>}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}