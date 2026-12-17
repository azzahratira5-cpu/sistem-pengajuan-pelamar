import React, {useState} from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { useApplications } from "../../data/applicationStore";
import { getRequiredDocumentKeys, isActiveService } from "../../data/applicationRequirements";
const submissionStatuses = ["Semua", "Draft", "Menunggu", "Kurang", "Lengkap", "Ditolak"];
export default function P05RiwayatPengajuan() {
	const { user } = useAuth();
	const applications = useApplications().filter((application) =>
		(!user || application.applicantEmail === user.email) && isActiveService(application.service),
	);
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
	const matchesFilters = (status: string, service: string, date: string, id: string) =>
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
										<option>Semua layanan</option><option>KK</option><option>KIA</option>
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
								).map((application) => {
									const requiredKeys = getRequiredDocumentKeys(application.service, application.childOverFive ?? null) ?? [];
									const uploadedRequiredCount = requiredKeys.filter((key) => Boolean(application.documents[key])).length;
									return (
									<div key={application.id} className="flex items-center self-stretch mb-[22px] ml-5 mr-[92px]">
										<div className="flex flex-col shrink-0 items-start gap-1">
											<span className="text-gray-900 text-[13px] font-bold">{application.id}</span>
											<span className="text-slate-500 text-[11px]">{application.service}</span>
										</div>
										<div className="flex-1 self-stretch" />
										<span className="text-slate-600 text-xs mr-32">{application.date}</span>
										<span className="text-slate-600 text-xs mr-[136px]">
											{uploadedRequiredCount}/{requiredKeys.length} diunggah
										</span>
										<span className={`text-[11px] font-bold mr-[137px] ${application.status === "Menunggu" ? "text-amber-800" : "text-slate-700"}`}>
											{application.status}
										</span>
										<Link
											to={application.status === "Draft" ? "/P03FormPengajuanLengkap" : application.status === "Kurang" ? "/P06DetailDanPerbaikanDokumen" : application.status === "Lengkap" ? "/P07PengajuanLengkap" : application.status === "Ditolak" ? "/P13DetailPengajuanDitolak" : "/P12DetailMenungguPemeriksaan"}
											state={{ applicationId: application.id, service: application.service, phone: application.phone, childOverFive: application.childOverFive, documents: Object.fromEntries(Object.entries(application.documents).map(([key, name]) => [key, { name }])) }}
											className="text-blue-600 text-xs font-bold">
											Lihat detail →
										</Link>
									</div>
									);
								})}
								{visibleCount === 0 && (
									<p className="px-5 py-8 text-center text-sm text-slate-500">
										Tidak ada pengajuan KK atau KIA yang sesuai dengan filter.
									</p>
								)}
								<div className="flex justify-between items-center self-stretch mb-[22px] ml-5 mr-[92px]">
									<span className="text-slate-500 text-[11px]">
										Menampilkan {visibleCount} pengajuan
									</span>
									<span className="text-slate-500 text-[11px]">Data tersinkron dari server</span>
								</div>
							</div>
							<div className="mt-3 text-xs text-blue-700" role="status">Daftar permohonan dimuat dari server.</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}