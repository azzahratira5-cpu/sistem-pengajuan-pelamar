import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { Link } from "react-router-dom";
import { useLiveApplicationData } from "../../data/applicationStore";
import { buildStaffNotifications, StaffNotificationMenu, useStaffNotificationState } from "../../components/StaffNotificationMenu";
export default () => {
	const { user, logout } = useAuth();
	const navigate = useNavigate();
	const { applications, loading, error } = useLiveApplicationData();
	const notifications = buildStaffNotifications(applications);
	const notificationState = useStaffNotificationState(notifications);
	const accountName = user?.name?.trim() || "Petugas";
	const accountInitials = accountName.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
	const pendingApplications = applications.filter((application) => application.status === "Menunggu");
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#F7F8FB]">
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
						<div className="flex items-center self-stretch bg-blue-50 mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/oy1wswrl_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T01DashboardPetugas" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] font-bold py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/m40ctded_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T02AntreanPengajuan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Pengajuan masuk</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[53px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/b72i2bxj_expires_30_days.png"} 
								className="w-5 h-5 mr-3 rounded-lg object-fill"
							/>
							<Link to="/T07NotifikasiPetugas" className="text-slate-600 text-[13px] hover:text-blue-600">Notifikasi</Link>
							<div className="flex-1 self-stretch">
							</div>
							<div className="flex flex-col shrink-0 items-start bg-blue-100 py-0.5 px-2 rounded-[5px]">
								<span className="text-blue-600 text-[11px] font-bold" >
									{pendingApplications.length}
								</span>
							</div>
						</div>
						<span className="text-slate-500 text-[10px] font-bold mb-[13px]" >
							AKUN
						</span>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/3xzbvsj5_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T08ProfilPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[302px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/yr9l4112_expires_30_days.png"} 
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
						<button type="button" onClick={()=>{logout(); navigate("/");}} className="flex items-center self-stretch bg-white text-left rounded-lg hover:bg-slate-50">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/iws6ob01_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<span className="flex-1 self-stretch text-red-700 text-[13px] py-[13px] mr-1">Keluar</span>
						</button>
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/3va3u3zt_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari nama / ID pengajuan
									</span>
								</div>
								<StaffNotificationMenu
									notifications={notifications}
									readKeys={notificationState.readKeys}
									unreadCount={notificationState.unreadCount}
									loading={loading}
									error={error}
									onToggleRead={notificationState.toggleRead}
									onMarkAllRead={notificationState.markAllRead}
								/>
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
						<div className="flex flex-col items-start self-stretch pb-[18px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Petugas  /  Dashboard
							</span>
							<div className="flex justify-between items-center self-stretch mb-[7px]">
								<span className="text-gray-900 text-[28px] font-bold" >
									Selamat bertugas, {user?.name ?? "Petugas"}
								</span>
								<button type="button" className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-[38px] rounded-[7px] border-0"
									onClick={()=>navigate("/T02AntreanPengajuan")}>
									<span className="text-white text-xs font-bold" >
										Buka antrean →
									</span>
								</button>
							</div>
							<span className="text-slate-500 text-sm mb-[41px]" >
								Tinjau pengajuan masuk dan tindak lanjuti dokumen yang perlu diperiksa.
							</span>
							<div className="flex items-center self-stretch mb-6 gap-[21px]">
								<div className="flex flex-1 flex-col items-start bg-white py-4 pl-5 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs mb-[11px]" >
										Menunggu
									</span>
									<span className="text-amber-800 text-3xl font-bold mb-[1px]" >
										{3 + pendingApplications.length}
									</span>
									<span className="text-slate-500 text-[11px]" >
										Perlu pemeriksaan
									</span>
								</div>
								<div className="flex flex-1 flex-col items-start bg-white py-4 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs mb-[11px] ml-5" >
										Perlu perbaikan
									</span>
									<span className="text-orange-800 text-3xl font-bold mb-[1px] ml-5" >
										{applications.filter((application) => application.status === "Kurang").length}
									</span>
									<span className="text-slate-500 text-[11px] ml-5" >
										Menunggu revisi Pelamar
									</span>
								</div>
								<div className="flex flex-1 flex-col items-start bg-white py-4 pl-5 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs mb-[11px]" >
										Lengkap
									</span>
									<span className="text-green-800 text-3xl font-bold mb-[1px]" >
										{applications.filter((application) => application.status === "Lengkap").length}
									</span>
									<span className="text-slate-500 text-[11px]" >
										Dokumen disetujui
									</span>
								</div>
								<div className="flex flex-1 flex-col items-start bg-white py-4 pl-5 rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs mb-[11px]" >
										Ditolak
									</span>
									<span className="text-red-800 text-3xl font-bold mb-[1px]" >
										{applications.filter((application) => application.status === "Ditolak").length}
									</span>
									<span className="text-slate-500 text-[11px]" >
										Keputusan akhir
									</span>
								</div>
							</div>
							<div className="flex justify-between items-center self-stretch bg-blue-50 py-[17px] px-5 mb-[33px] rounded-[10px] border border-solid border-blue-200">
								<div className="flex flex-col shrink-0 items-start gap-[7px]">
									<span className="text-[#102B60] text-base font-bold mr-6" >
										{pendingApplications.length} pengajuan menunggu pemeriksaan Anda
									</span>
									<span className="text-slate-600 text-xs" >
										Mulai dari pengajuan terlama untuk menjaga urutan pelayanan.
									</span>
								</div>
								<button type="button" className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-11 rounded-[7px] border-0"
									onClick={()=>navigate("/T02AntreanPengajuan")}>
									<span className="text-white text-xs font-bold" >
										Mulai periksa →
									</span>
								</button>
							</div>
							<div className="flex justify-between items-center self-stretch mb-[17px] mr-[35px]">
								<span className="text-gray-900 text-lg font-bold" >
									Pengajuan masuk terbaru
								</span>
								<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={()=>navigate("/T02AntreanPengajuan")}>
									Lihat semua ({applications.length}) →
								</button>
							</div>
							<div className="self-stretch bg-white pt-[1px] mb-6 rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex items-center self-stretch bg-slate-100 py-3.5 px-[19px] mb-[22px] mx-[1px] rounded-[9px]">
									<span className="text-slate-500 text-[11px] font-bold" >
										Pelamar
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-[11px] font-bold" >
										Layanan
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-[11px] font-bold mr-[136px]" >
										Waktu masuk
									</span>
									<span className="text-slate-500 text-[11px] font-bold" >
										Status
									</span>
									<div className="flex-1 self-stretch">
									</div>
									<span className="text-slate-500 text-[11px] font-bold" >
										Aksi
									</span>
								</div>
								{applications.slice().reverse().slice(0, 3).map((application) => (
									<div key={application.id} className="flex items-center self-stretch mb-[35px] mx-5">
										<div className="flex flex-col shrink-0 items-center gap-1.5">
											<span className="text-gray-900 text-[13px] font-bold">{application.applicantName}</span>
											<span className="text-slate-500 text-[10px]">ID: {application.id}</span>
										</div>
										<div className="flex-1 self-stretch" />
										<span className="text-slate-600 text-xs">{application.service}</span>
										<div className="flex-1 self-stretch" />
										<span className="text-slate-600 text-xs mr-[100px]">{new Date(application.createdAt).toLocaleString("id-ID")}</span>
										<span className="text-amber-800 text-[11px] font-bold mr-[135px]">{application.status}</span>
										<button type="button" className="text-blue-600 text-xs font-bold hover:underline" onClick={() => navigate("/T03VerifikasiDokumen", { state: { applicationId: application.id } })}>
											Detail →
										</button>
									</div>
								))}
								{applications.length === 0 && <p className="p-5 text-sm text-slate-500">Belum ada permohonan yang masuk.</p>}
							</div>
							<div className="flex flex-col items-start self-stretch bg-white pt-3.5 rounded-[10px] border border-solid border-[#DFE6F0]">
								<span className="text-[#102B60] text-sm font-bold mb-4 ml-5" >
									Aktivitas terakhir
								</span>
								<span className="text-slate-600 text-xs mb-[33px] ml-5" >
									Aktivitas pemeriksaan terbaru akan muncul setelah status permohonan diperbarui.
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}