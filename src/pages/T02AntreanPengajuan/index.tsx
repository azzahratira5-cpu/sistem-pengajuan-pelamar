import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useApplications } from "../../data/applicationStore";
import { useAuth } from "../../auth/AuthContext";
export default () => {
	const navigate = useNavigate();
	const { user } = useAuth();
	const accountName = user?.name?.trim() || "Petugas";
	const accountInitials = accountName.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
	const applications = useApplications();
	const [statusFilter, setStatusFilter] = useState("Semua");
	const [serviceFilter, setServiceFilter] = useState("Semua layanan");
	const [dateFilter, setDateFilter] = useState("Semua tanggal");
	const [appliedSearch, setAppliedSearch] = useState("");
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const [input7, onChangeInput7] = useState('');
	const matchesFilter = (searchableText: string, status: string, service: string, daysAgo: number) => {
		const query = appliedSearch.toLocaleLowerCase();
		const matchesDate = dateFilter === "Semua tanggal" || (dateFilter === "7 hari" && daysAgo <= 7) || (dateFilter === "30 hari" && daysAgo <= 30);
		return applications.some((application) => searchableText.includes(application.id)) &&
			(!query || searchableText.toLocaleLowerCase().includes(query)) &&
			(statusFilter === "Semua" || statusFilter === status) &&
			(serviceFilter === "Semua layanan" || serviceFilter === service) &&
			matchesDate;
	};
	const submittedItems = applications.map((application) => ({
		name: application.applicantName,
		id: application.id,
		service: application.service,
		status: application.status,
		daysAgo: Math.max(0, Math.floor((Date.now() - new Date(application.createdAt).getTime()) / 86400000)),
		applicationId: application.id,
	}));
	const visibleItems = submittedItems.filter((item) => matchesFilter(
		`${item.name} ${item.id}`, item.status, item.service, item.daysAgo,
	));
	const exportQueue = () => {
		const rows = [
			["Pelamar", "ID", "Layanan", "Status"],
			...visibleItems.map((item) => [item.name, item.id, item.service, item.status]),
		];
		const csv = rows.map((row) => row.map((value) => `"${value.replace(/"/g, '""')}"`).join(",")).join("\r\n");
		const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
		const anchor = document.createElement("a");
		anchor.href = url;
		anchor.download = "antrean-demo.csv";
		document.body.appendChild(anchor);
		anchor.click();
		anchor.remove();
		window.setTimeout(() => URL.revokeObjectURL(url), 0);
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/u4caykt1_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T01DashboardPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/n590k8gv_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T02AntreanPengajuan" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] font-bold py-[13px] mr-1 border-0 hover:text-blue-600">Pengajuan masuk</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[53px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/gbfu5977_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/9p39gv49_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T08ProfilPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[302px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/v87hs2ed_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/9rbsxh2b_expires_30_days.png"} 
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/eidaatbu_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari nama / ID pengajuan
									</span>
								</div>
								<div className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/kp53c37y_expires_30_days.png"} 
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
											{accountInitials}
										</span>
									</button>
									<div className="flex flex-col shrink-0 items-start mr-[92px] gap-0.5">
										<span className="text-gray-900 text-[13px] font-bold mr-5" >
											{accountName}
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
						<div className="flex flex-col items-start self-stretch pb-[38px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Petugas  /  Pengajuan masuk
							</span>
							<div className="flex justify-between items-center self-stretch mb-[7px]">
								<span className="text-gray-900 text-[28px] font-bold" >
									Pengajuan masuk
								</span>
								<button className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[31px] rounded-[7px] border border-solid border-[#DFE6F0]"
									onClick={exportQueue}>
									<span className="text-slate-700 text-xs font-bold" >
										↓ Ekspor daftar
									</span>
								</button>
							</div>
							<span className="text-slate-500 text-sm mb-[41px]" >
								Cari pelamar, saring status, dan buka detail untuk memulai pemeriksaan.
							</span>
							<div className="flex flex-col items-start self-stretch bg-white py-5 pr-[65px] mb-6 gap-[29px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex flex-wrap gap-5 ml-5 text-[13px] font-bold">
									{["Semua", "Menunggu", "Kurang", "Lengkap", "Ditolak"].map((status) => {
										const allItems = submittedItems;
										const count = status === "Semua" ? allItems.length : allItems.filter((item) => item.status === status).length;
										return (
										<button key={status} type="button" onClick={() => setStatusFilter(status)} className={statusFilter === status ? "text-blue-600" : "text-slate-500 hover:text-blue-600"}>
											{status} ({count})
										</button>
										);
									})}
								</div>
								<div className="flex items-center self-stretch ml-5">
									<input
										placeholder="Cari Pelamar / nomor pengajuan"
										value={input7}
										onChange={(event)=>onChangeInput7(event.target.value)}
										className="flex-1 self-stretch text-slate-500 bg-slate-50 text-xs py-[13px] px-3.5 mr-4 rounded-[7px] border border-solid border-[#DFE6F0]"
									/>
									<select aria-label="Filter layanan" value={serviceFilter} onChange={(event) => setServiceFilter(event.target.value)} className="bg-white text-slate-700 text-xs py-[11px] px-4 mr-4 rounded-[7px] border border-solid border-[#DFE6F0]">
										<option>Semua layanan</option>
										<option>Izin Usaha</option>
										<option>Surat Keterangan</option>
									</select>
									<select aria-label="Filter tanggal" value={dateFilter} onChange={(event) => setDateFilter(event.target.value)} className="bg-white text-slate-700 text-xs py-[11px] px-4 mr-4 rounded-[7px] border border-solid border-[#DFE6F0]">
										<option>Semua tanggal</option>
										<option>7 hari</option>
										<option>30 hari</option>
									</select>
									<button className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-[33px] mr-[41px] rounded-[7px] border-0"
										onClick={()=>setAppliedSearch(input7.trim())}>
										<span className="text-white text-xs font-bold" >
											Terapkan
										</span>
									</button>
									<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={() => { onChangeInput7(""); setAppliedSearch(""); setStatusFilter("Semua"); setServiceFilter("Semua layanan"); setDateFilter("Semua tanggal"); }}>
										Reset
									</button>
								</div>
							</div>
							<div className="self-stretch bg-white pt-[1px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex items-center self-stretch bg-slate-100 py-3.5 px-[19px] mb-[18px] mx-[1px] rounded-[9px]">
									<span className="text-slate-500 text-[11px] font-bold" >
										Pelamar / ID
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-[11px] font-bold" >
										Layanan
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-[11px] font-bold mr-[147px]" >
										Masuk ↓
									</span>
									<span className="text-slate-500 text-[11px] font-bold mr-[104px]" >
										Dokumen
									</span>
									<span className="text-slate-500 text-[11px] font-bold mr-[137px]" >
										Status
									</span>
									<span className="text-slate-500 text-[11px] font-bold" >
										Aksi
									</span>
								</div>
								{submittedItems.filter((item) => matchesFilter(
									`${item.name} ${item.id}`, item.status, item.service, item.daysAgo,
								)).map((item) => {
									const application = applications.find((entry) => entry.id === item.applicationId);
									return (
										<div key={item.applicationId} className="flex items-center self-stretch mb-[18px] ml-5 mr-[76px]">
											<div className="flex flex-col shrink-0 items-start gap-1.5">
												<span className="text-gray-900 text-[13px] font-bold">{item.name}</span>
												<span className="text-slate-500 text-[10px]">{item.id}</span>
											</div>
											<div className="flex-1 self-stretch" />
											<span className="text-slate-600 text-xs">{item.service}</span>
											<div className="flex-1 self-stretch" />
											<span className="text-slate-600 text-xs mr-[95px]">
												{application ? new Date(application.createdAt).toLocaleString("id-ID") : ""}
											</span>
											<span className="text-slate-600 text-xs mr-[136px]">
												{Object.keys(application?.documents ?? {}).length}/5
											</span>
											<span className="text-amber-800 text-[11px] font-bold mr-[88px]">{item.status}</span>
											<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={() => navigate("/T03VerifikasiDokumen", { state: { applicationId: item.applicationId } })}>
												Detail →
											</button>
										</div>
									);
								})}
								<div style={{ display: matchesFilter("Budi Santoso IU-2026-0142", "Kurang", "Izin Usaha", 0) ? undefined : "none" }} className="flex items-center self-stretch mb-[18px] ml-5 mr-[76px]">
									<div className="flex flex-col shrink-0 items-start gap-1.5">
										<span className="text-gray-900 text-[13px] font-bold" >
											Budi Santoso
										</span>
										<span className="text-slate-500 text-[10px] mr-4" >
											IU-2026-0142
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs" >
										Izin Usaha
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-[120px]" >
										17 Nov, 08.15
									</span>
									<span className="text-slate-600 text-xs mr-[136px]" >
										2/5
									</span>
									<button className="flex flex-col shrink-0 items-start bg-orange-50 text-left py-[5px] px-3 mr-[102px] rounded-md border-0"
										onClick={()=>navigate("/T03VerifikasiDokumen")}>
										<span className="text-orange-800 text-[11px] font-bold" >
											Kurang
										</span>
									</button>
									<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={()=>navigate("/T03VerifikasiDokumen")}>
										Detail →
									</button>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-[11px] mx-5">
								</div>
								<div style={{ display: matchesFilter("Andi Wijaya IU-2026-0137", "Menunggu", "Izin Usaha", 0) ? undefined : "none" }} className="flex items-center self-stretch mb-[18px] ml-5 mr-[76px]">
									<div className="flex flex-col shrink-0 items-center gap-1.5">
										<span className="text-gray-900 text-[13px] font-bold" >
											Andi Wijaya
										</span>
										<span className="text-slate-500 text-[10px]" >
											IU-2026-0137
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs" >
										Izin Usaha
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-[119px]" >
										17 Nov, 07.30
									</span>
									<span className="text-slate-600 text-xs mr-[136px]" >
										0/5
									</span>
									<button className="flex flex-col shrink-0 items-start bg-amber-100 text-left py-[5px] px-3 mr-[88px] rounded-md border-0"
										onClick={()=>navigate("/T03VerifikasiDokumen")}>
										<span className="text-amber-800 text-[11px] font-bold" >
											Menunggu
										</span>
									</button>
									<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={()=>navigate("/T03VerifikasiDokumen")}>
										Detail →
									</button>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-[11px] mx-5">
								</div>
								<div style={{ display: matchesFilter("Dewi Lestari SK-2026-0092", "Menunggu", "Surat Keterangan", 1) ? undefined : "none" }} className="flex items-center self-stretch mb-[18px] ml-5 mr-[76px]">
									<div className="flex flex-col shrink-0 items-center gap-1.5">
										<span className="text-gray-900 text-[13px] font-bold" >
											Dewi Lestari
										</span>
										<span className="text-slate-500 text-[10px]" >
											SK-2026-0092
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-[107px]" >
										Surat Keterangan
									</span>
									<span className="text-slate-600 text-xs mr-[122px]" >
										16 Nov, 15.10
									</span>
									<span className="text-slate-600 text-xs mr-[136px]" >
										0/3
									</span>
									<button className="flex flex-col shrink-0 items-start bg-amber-100 text-left py-[5px] px-3 mr-[88px] rounded-md border-0"
										onClick={()=>navigate("/T03VerifikasiDokumen")}>
										<span className="text-amber-800 text-[11px] font-bold" >
											Menunggu
										</span>
									</button>
									<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={()=>navigate("/T03VerifikasiDokumen")}>
										Detail →
									</button>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-[11px] mx-5">
								</div>
								<div style={{ display: matchesFilter("Ahmad Fauzi IU-2026-0136", "Menunggu", "Izin Usaha", 1) ? undefined : "none" }} className="flex items-center self-stretch mb-[18px] ml-5 mr-[76px]">
									<div className="flex flex-col shrink-0 items-start gap-1.5">
										<span className="text-gray-900 text-[13px] font-bold" >
											Ahmad Fauzi
										</span>
										<span className="text-slate-500 text-[10px] mr-[15px]" >
											IU-2026-0136
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs" >
										Izin Usaha
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-[118px]" >
										16 Nov, 14.40
									</span>
									<span className="text-slate-600 text-xs mr-[136px]" >
										0/5
									</span>
									<button className="flex flex-col shrink-0 items-start bg-amber-100 text-left py-[5px] px-3 mr-[88px] rounded-md border-0"
										onClick={()=>navigate("/T03VerifikasiDokumen")}>
										<span className="text-amber-800 text-[11px] font-bold" >
											Menunggu
										</span>
									</button>
									<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={()=>navigate("/T03VerifikasiDokumen")}>
										Detail →
									</button>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-[11px] mx-5">
								</div>
								<div style={{ display: matchesFilter("Siti Aminah SK-2026-0090", "Lengkap", "Surat Keterangan", 3) ? undefined : "none" }} className="flex items-center self-stretch mb-[18px] ml-5 mr-[76px]">
									<div className="flex flex-col shrink-0 items-center gap-1.5">
										<span className="text-gray-900 text-[13px] font-bold" >
											Siti Aminah
										</span>
										<span className="text-slate-500 text-[10px]" >
											SK-2026-0090
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-[107px]" >
										Surat Keterangan
									</span>
									<span className="text-slate-600 text-xs mr-[120px]" >
										14 Nov, 09.12
									</span>
									<span className="text-slate-600 text-xs mr-[136px]" >
										3/3
									</span>
									<button className="flex flex-col shrink-0 items-start bg-green-100 text-left py-[5px] px-3 mr-[95px] rounded-md border-0"
										onClick={()=>navigate("/T03VerifikasiDokumen")}>
										<span className="text-green-800 text-[11px] font-bold" >
											Lengkap
										</span>
									</button>
									<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={()=>navigate("/T03VerifikasiDokumen")}>
										Detail →
									</button>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-[11px] mx-5">
								</div>
								<div style={{ display: matchesFilter("Budi Santoso IU-2026-0120", "Ditolak", "Izin Usaha", 12) ? undefined : "none" }} className="flex items-center self-stretch mb-[18px] ml-5 mr-[76px]">
									<div className="flex flex-col shrink-0 items-start gap-1.5">
										<span className="text-gray-900 text-[13px] font-bold" >
											Budi Santoso
										</span>
										<span className="text-slate-500 text-[10px] mr-4" >
											IU-2026-0120
										</span>
									</div>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs" >
										Izin Usaha
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-600 text-xs mr-[117px]" >
										05 Nov, 10.00
									</span>
									<span className="text-slate-600 text-xs mr-[138px]" >
										1/5
									</span>
									<div className="flex flex-col shrink-0 items-start bg-red-100 py-[5px] pl-3 pr-[27px] mr-[95px] rounded-md">
										<span className="text-red-800 text-[11px] font-bold" >
											Ditolak
										</span>
									</div>
									<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={()=>navigate("/T03VerifikasiDokumen")}>
										Detail →
									</button>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-[43px] mx-5">
								</div>
								<div className="flex justify-between items-center self-stretch mb-[23px] ml-5 mr-[105px]">
									<span className="text-slate-500 text-[11px]" >
										{visibleItems.length === 0 ? "Tidak ada pengajuan yang cocok" : `Menampilkan ${visibleItems.length} pengajuan`}
									</span>
									<span className="text-slate-500 text-[11px]" >
										Pengajuan tersimpan di server
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}