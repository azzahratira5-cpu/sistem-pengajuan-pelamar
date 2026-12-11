import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export default () => {
	const navigate = useNavigate();
	const [query, setQuery] = useState("");
	const normalizedQuery = query.trim().toLocaleLowerCase();
	const showBusinessService = !normalizedQuery || "kk".includes(normalizedQuery);
	const showCertificateService = !normalizedQuery || "kia".includes(normalizedQuery);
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/o4i7bbjv_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/v24ibplu_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] font-bold py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-white py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/qgncgvs3_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-slate-600 text-[13px] hover:text-blue-600">Riwayat pengajuan</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/qxk6mwo2_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/ptkxd39l_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[247px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/ghdpo1hi_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/nqtun2td_expires_30_days.png"} 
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/hen3tpl6_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari layanan / ID pengajuan
									</span>
								</div>
								<div className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/jvkrg83g_expires_30_days.png"} 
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
						<div className="flex flex-col items-start self-stretch pb-[26px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Pelamar  /  Layanan tersedia
							</span>
							<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
								Pilih layanan Anda
							</span>
							<span className="text-slate-500 text-sm mb-[41px]" >
								Lihat persyaratan sebelum memulai pengajuan baru.
							</span>
							<form className="flex justify-between items-center self-stretch bg-white py-[15px] px-5 mb-[30px] rounded-[10px] border border-solid border-[#DFE6F0]" onSubmit={(event) => { event.preventDefault(); setQuery((value) => value.trim()); }}>
								<input aria-label="Cari layanan" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari layanan berdasarkan nama..." className="min-w-0 flex-1 text-slate-500 text-[13px] outline-none" />
								<button type="submit" className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-[38px] rounded-[7px] border-0 hover:bg-blue-700">
									<span className="text-white text-xs font-bold" >
										Cari
									</span>
								</button>
							</form>
							<div className="flex items-center self-stretch mb-[31px] gap-5">
								<div style={{ display: showBusinessService ? undefined : "none" }} className="flex flex-1 flex-col items-start bg-white py-[27px] pr-6 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-blue-600 text-[11px] font-bold mb-[18px] ml-6" >
										LAYANAN 01
									</span>
									<span className="text-[#102B60] text-2xl font-bold mb-3 ml-6" >
										KK
									</span>
									<span className="text-slate-500 text-sm mb-[60px] ml-6" >
										Pelayanan pembuatan atau perubahan Kartu Keluarga.
									</span>
									<span className="text-gray-900 text-sm font-bold mb-[17px] ml-6" >
										Persyaratan dokumen
									</span>
									<span className="text-slate-600 text-[13px] mb-[9px] ml-6" >
										✓   Buku Nikah / Kutipan Akta Perkawinan atau Akta Perceraian · Wajib
									</span>
									<span className="text-slate-600 text-[13px] mb-[9px] ml-6" >
										✓   Surat Keterangan Pindah / Pindah Datang · Wajib
									</span>
									<button className="flex flex-col items-center self-stretch bg-blue-600 text-left py-[11px] ml-6 rounded-[7px] border-0"
										onClick={()=>navigate("/P03FormPengajuanLengkap", { state: { service: "KK" } })}>
										<span className="text-white text-xs font-bold" >
											Ajukan KK
										</span>
									</button>
								</div>
								<div style={{ display: showCertificateService ? undefined : "none" }} className="flex flex-1 flex-col items-start bg-white py-[27px] pr-6 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-blue-600 text-[11px] font-bold mb-[18px] ml-6" >
										LAYANAN 02
									</span>
									<span className="text-[#102B60] text-2xl font-bold mb-3 ml-6" >
										KIA
									</span>
									<span className="text-slate-500 text-sm mb-[60px] ml-6" >
										Pelayanan penerbitan Kartu Identitas Anak.
									</span>
									<span className="text-gray-900 text-sm font-bold mb-[17px] ml-6" >
										Persyaratan dokumen
									</span>
									<span className="text-slate-600 text-[13px] mb-[9px] ml-6" >
										✓   Fotocopy Kutipan Akta Kelahiran · Wajib
									</span>
									<span className="text-slate-600 text-[13px] mb-[9px] ml-6" >
										✓   KK asli orang tua/wali · Wajib
									</span>
									<span className="text-slate-600 text-[13px] mb-[92px] ml-6" >
										✓   KTP asli kedua orang tua/wali · Wajib
									</span>
									<span className="text-slate-600 text-[13px] mb-9 ml-6" >
										✓   Foto untuk anak di atas 5 tahun · Wajib
									</span>
									<button className="flex flex-col items-center self-stretch bg-blue-600 text-left py-[11px] ml-6 rounded-[7px] border-0"
										onClick={()=>navigate("/P03FormPengajuanLengkap", { state: { service: "KIA" } })}>
										<span className="text-white text-xs font-bold" >
											Ajukan KIA
										</span>
									</button>
								</div>
							</div>
							{!showBusinessService && !showCertificateService && <p role="status" className="text-sm text-slate-500">Layanan tidak ditemukan.</p>}
							<div className="flex flex-col items-start self-stretch bg-blue-50 py-[22px] gap-[11px] rounded-[10px] border border-solid border-blue-200">
								<span className="text-[#102B60] text-base font-bold ml-[22px]" >
									Sebelum mengajukan
								</span>
								<span className="text-slate-600 text-[13px] w-[493px] ml-[22px]" >
									01   Siapkan file PDF/JPG, maksimal 2 MB per dokumen.\n02   Pastikan identitas, tulisan, dan cap dokumen terlihat jelas.\n03   Draft dapat disimpan; status pemeriksaan muncul setelah pengajuan dikirim.
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}