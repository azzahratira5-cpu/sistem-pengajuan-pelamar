import React, {useState} from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { useApplications } from "../../data/applicationStore";
const submissionStatuses = ["Semua", "Draft", "Menunggu", "Kurang", "Lengkap", "Ditolak"];
export default function P05RiwayatPengajuan() {
	const { user } = useAuth();
	const applications = useApplications().filter((application) => !user || application.applicantEmail === user.email);
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const [input7, onChangeInput7] = useState('');
	const [statusFilter, setStatusFilter] = useState("Semua");
	const [serviceFilter, setServiceFilter] = useState("Semua layanan");
	const [dateFilter, setDateFilter] = useState("Semua tanggal");
	const [draftVisible, setDraftVisible] = useState(false);
	const [localMessage, setLocalMessage] = useState("");
	const matchesFilters = (status: string, service: string, date: string, id: string) =>
		applications.some((application) => application.id === id) &&
		(id !== "DRAFT-017" || draftVisible) &&
		(statusFilter === "Semua" || statusFilter === status) &&
		(serviceFilter === "Semua layanan" || serviceFilter === service) &&
		(dateFilter === "Semua tanggal" || (dateFilter === "November 2026" && date.includes("Nov 2026"))) &&
		`${id} ${service}`.toLowerCase().includes(input7.toLowerCase());
	const submittedEntries = applications.map((application) => ({
		...application,
		date: new Date(application.createdAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
	}));
	const visibleCount = submittedEntries.filter((application) =>
		matchesFilters(application.status, application.service, application.date, application.id),
	).length;
	const statusCounts: Record<string, number> = {
		Semua: visibleCount,
		Draft: applications.filter((application) => application.status === "Draft").length,
		Menunggu: applications.filter((application) => application.status === "Menunggu").length,
		Kurang: applications.filter((application) => application.status === "Kurang").length,
		Lengkap: applications.filter((application) => application.status === "Lengkap").length,
		Ditolak: applications.filter((application) => application.status === "Ditolak").length,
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/rx63xtxz_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/wpmmub4a_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/gxoc9hoj_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-blue-600 text-[13px] font-bold">Riwayat pengajuan</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/4kf3m2fh_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/c5ojrs2g_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[247px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/7bdr0u8p_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/db8qeffl_expires_30_days.png"} 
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/68e3b0u2_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari layanan / ID pengajuan
									</span>
								</Link>
								<Link to="/P08NotifikasiPelamar" className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/47dvjc12_expires_30_days.png"} 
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
						<div className="flex flex-col items-start self-stretch pb-[21px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Pelamar  /  Riwayat pengajuan
							</span>
							<div className="flex justify-between items-center self-stretch mb-[7px]">
								<span className="text-gray-900 text-[28px] font-bold" >
									Riwayat pengajuan
								</span>
								<Link to="/P02KatalogLayanan" className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-8 rounded-[7px] border-0">
									<span className="text-white text-xs font-bold" >
										+ Pengajuan baru
									</span>
								</Link>
							</div>
							<span className="text-slate-500 text-sm mb-[41px]" >
								Seluruh draft, progres pemeriksaan, dan hasil pengajuan Anda.
							</span>
							<div className="flex flex-col items-start self-stretch bg-white py-5 pr-5 mb-[25px] gap-[27px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex flex-wrap gap-2 ml-5">
									{submissionStatuses.map((status) => <button key={status} type="button" onClick={() => setStatusFilter(status)} className={`text-[13px] font-bold px-2 py-1 rounded ${statusFilter === status ? "text-blue-600 bg-blue-50" : "text-slate-500"}`}>{status} ({statusCounts[status]})</button>)}
								</div>
								<div className="flex items-center self-stretch ml-5 gap-4">
									<input
										placeholder="Cari ID pengajuan / nama layanan"
										value={input7}
										onChange={(event)=>onChangeInput7(event.target.value)}
										className="flex-1 self-stretch text-slate-500 bg-[#F7F9FC] text-xs py-[13px] px-[15px] rounded-[7px] border border-solid border-[#DFE6F0]"
									/>
									<select aria-label="Filter layanan" value={serviceFilter} onChange={(event) => setServiceFilter(event.target.value)} className="text-slate-700 bg-white text-xs font-bold py-[11px] px-4 rounded-[7px] border border-solid border-[#DFE6F0]">
										<option>Semua layanan</option><option>Izin Usaha</option><option>Surat Keterangan</option>
									</select>
									<select aria-label="Filter tanggal" value={dateFilter} onChange={(event) => setDateFilter(event.target.value)} className="text-slate-700 bg-white text-xs font-bold py-[11px] px-4 rounded-[7px] border border-solid border-[#DFE6F0]">
										<option>Semua tanggal</option><option>November 2026</option>
									</select>
									<button type="button" className="text-slate-700 bg-white text-xs font-bold py-[11px] px-4 rounded-[7px] border border-solid border-[#DFE6F0]" onClick={() => { setStatusFilter("Semua"); setServiceFilter("Semua layanan"); setDateFilter("Semua tanggal"); onChangeInput7(""); }}>Reset filter</button>
								</div>
							</div>
							<div className="self-stretch bg-white pt-[1px] mb-7 rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex items-center self-stretch bg-slate-100 py-3.5 px-[19px] mb-4 mx-[1px] rounded-[9px]">
									<span className="text-slate-500 text-[11px] font-bold" >
										ID / Layanan
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-[11px] font-bold mr-[99px]" >
										Tanggal pengajuan
									</span>
									<span className="text-slate-500 text-[11px] font-bold mr-[135px]" >
										Kelengkapan
									</span>
									<span className="text-slate-500 text-[11px] font-bold mr-[179px]" >
										Status
									</span>
									<span className="text-slate-500 text-[11px] font-bold" >
										Aksi
									</span>
								</div>
								{submittedEntries.filter((application) =>
									matchesFilters(application.status, application.service, application.date, application.id),
								).map((application) => (
									<div key={application.id} className="flex items-center self-stretch mb-[22px] ml-5 mr-[92px]">
										<div className="flex flex-col shrink-0 items-start gap-1">
											<span className="text-gray-900 text-[13px] font-bold">{application.id}</span>
											<span className="text-slate-500 text-[11px]">{application.service}</span>
										</div>
										<div className="flex-1 self-stretch" />
										<span className="text-slate-600 text-xs mr-32">{application.date}</span>
										<span className="text-slate-600 text-xs mr-[136px]">
											{Object.keys(application.documents).length}/5 diunggah
										</span>
										<span className={`text-[11px] font-bold mr-[137px] ${application.status === "Menunggu" ? "text-amber-800" : "text-slate-700"}`}>
											{application.status}
										</span>
										<Link
											to={application.status === "Draft" ? "/P03FormPengajuanLengkap" : application.status === "Kurang" ? "/P06DetailDanPerbaikanDokumen" : application.status === "Lengkap" ? "/P07PengajuanLengkap" : application.status === "Ditolak" ? "/P13DetailPengajuanDitolak" : "/P12DetailMenungguPemeriksaan"}
											state={{ applicationId: application.id, service: application.service, phone: application.phone, documents: Object.fromEntries(Object.entries(application.documents).map(([key, name]) => [key, { name }])) }}
											className="text-blue-600 text-xs font-bold">
											Lihat detail →
										</Link>
									</div>
								))}
								<div style={{display: matchesFilters("Kurang", "Izin Usaha", "17 Nov 2026", "IU-2026-0142") ? "flex" : "none"}} className="flex items-center self-stretch mb-[22px] ml-5 mr-[109px]">
									<div className="flex flex-col shrink-0 items-start gap-1">
										<span className="text-gray-900 text-[13px] font-bold" >
											IU-2026-0142
										</span>
										<span className="text-slate-500 text-[11px] mr-[37px]" >
											Izin Usaha
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-[129px]" >
										17 Nov 2026
									</span>
									<span className="text-slate-600 text-xs mr-[137px]" >
										2/5 lengkap
									</span>
									<div className="flex flex-col shrink-0 items-start bg-orange-50 py-[5px] px-3 mr-36 rounded-md">
										<span className="text-orange-800 text-[11px] font-bold" >
											Kurang
										</span>
									</div>
									<Link to="/P06DetailDanPerbaikanDokumen" className="text-blue-600 text-xs font-bold">Perbaiki →</Link>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-2.5 mx-5">
								</div>
								<div style={{display: matchesFilters("Lengkap", "Surat Keterangan", "14 Nov 2026", "SK-2026-0089") ? "flex" : "none"}} className="flex items-center self-stretch mb-[22px] ml-5 mr-[92px]">
									<div className="flex flex-col shrink-0 items-center gap-1">
										<span className="text-gray-900 text-[13px] font-bold" >
											SK-2026-0089
										</span>
										<span className="text-slate-500 text-[11px]" >
											Surat Keterangan
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-32" >
										14 Nov 2026
									</span>
									<span className="text-slate-600 text-xs mr-[136px]" >
										3/3 lengkap
									</span>
									<div className="flex flex-col shrink-0 items-start bg-green-100 py-[5px] px-3 mr-[137px] rounded-md">
										<span className="text-green-800 text-[11px] font-bold" >
											Lengkap
										</span>
									</div>
									<Link to="/P07PengajuanLengkap" className="text-blue-600 text-xs font-bold">Lihat detail →</Link>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-2.5 mx-5">
								</div>
								<div style={{display: matchesFilters("Draft", "Izin Usaha", "Belum dikirim", "DRAFT-017") ? "flex" : "none"}} className="flex items-center self-stretch mb-[22px] ml-5 mr-[99px]">
									<div className="flex flex-col shrink-0 items-start gap-1">
										<span className="text-gray-900 text-[13px] font-bold" >
											DRAFT-017
										</span>
										<span className="text-slate-500 text-[11px] mr-[18px]" >
											Izin Usaha
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-[125px]" >
										Belum dikirim
									</span>
									<span className="text-slate-600 text-xs mr-[129px]" >
										2/5 diunggah
									</span>
									<div className="flex flex-col shrink-0 items-start bg-slate-200 py-[5px] pl-3 pr-6 mr-[151px] rounded-md">
										<span className="text-slate-600 text-[11px] font-bold" >
											Draft
										</span>
									</div>
									<Link to="/P03FormPengajuanLengkap" className="text-blue-600 text-xs font-bold">Lanjutkan →</Link>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-2.5 mx-5">
								</div>
								<div style={{display: matchesFilters("Menunggu", "Izin Usaha", "12 Nov 2026", "IU-2026-0131") ? "flex" : "none"}} className="flex items-center self-stretch mb-[22px] ml-5 mr-[92px]">
									<div className="flex flex-col shrink-0 items-start gap-1">
										<span className="text-gray-900 text-[13px] font-bold" >
											IU-2026-0131
										</span>
										<span className="text-slate-500 text-[11px] mr-[34px]" >
											Izin Usaha
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-32" >
										12 Nov 2026
									</span>
									<span className="text-slate-600 text-xs mr-[130px]" >
										0/5 diperiksa
									</span>
									<div className="flex flex-col shrink-0 items-start bg-amber-100 py-[5px] px-3 mr-[130px] rounded-md">
										<span className="text-amber-800 text-[11px] font-bold" >
											Menunggu
										</span>
									</div>
									<Link to="/P12DetailMenungguPemeriksaan" className="text-blue-600 text-xs font-bold">Lihat detail →</Link>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-2.5 mx-5">
								</div>
								<div style={{display: matchesFilters("Ditolak", "Izin Usaha", "05 Nov 2026", "IU-2026-0120") ? "flex" : "none"}} className="flex items-center self-stretch mb-[22px] ml-5 mr-[87px]">
									<div className="flex flex-col shrink-0 items-start gap-1">
										<span className="text-gray-900 text-[13px] font-bold" >
											IU-2026-0120
										</span>
										<span className="text-slate-500 text-[11px] mr-[37px]" >
											Izin Usaha
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-[126px]" >
										05 Nov 2026
									</span>
									<span className="text-slate-600 text-xs mr-[139px]" >
										1/5 lengkap
									</span>
									<div className="flex flex-col shrink-0 items-start bg-red-100 py-[5px] pl-3 pr-[27px] mr-[137px] rounded-md">
										<span className="text-red-800 text-[11px] font-bold" >
											Ditolak
										</span>
									</div>
									<Link to="/P13DetailPengajuanDitolak" className="text-blue-600 text-xs font-bold">Lihat alasan →</Link>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-[25px] mx-5">
								</div>
								<div className="flex justify-between items-center self-stretch mb-[22px] ml-5 mr-[92px]">
									<span className="text-slate-500 text-[11px]" >
										Menampilkan {visibleCount ? "hasil filter" : "0 hasil"} ({visibleCount} pengajuan)
									</span>
									<span className="text-slate-500 text-[11px]">Data tersinkron dari server</span>
								</div>
							</div>
							<div style={{display: draftVisible ? "flex" : "none"}} className="flex items-center self-stretch bg-white py-[15px] px-5 rounded-[10px] border border-solid border-[#DFE6F0]">
								<span className="text-slate-600 text-[13px]" >
									Draft tersimpan: Izin Usaha · terakhir diubah hari ini, 09.20
								</span>
								<div className="flex-1 self-stretch">
								</div>
								<button type="button" className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[31px] mr-[17px] rounded-[7px] border border-solid border-[#DFE6F0]" 								onClick={() => { setDraftVisible(false); setLocalMessage("Draft yang belum dikirim disimpan pada akun Anda."); }}>
									<span className="text-slate-700 text-xs font-bold" >
										Hapus draft
									</span>
								</button>
								<Link to="/P03FormPengajuanLengkap" className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-[29px] rounded-[7px] border-0">
									<span className="text-white text-xs font-bold" >
										Lanjutkan draft
									</span>
								</Link>
							</div>
							<div className="mt-3 text-xs text-blue-700" role="status">{localMessage || "Daftar permohonan dimuat dari server."}</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}