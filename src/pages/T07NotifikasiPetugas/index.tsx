import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import {
	buildStaffNotifications,
	StaffNotificationItem,
	StaffNotificationMenu,
	useStaffNotificationState,
} from "../../components/StaffNotificationMenu";
import { useLiveApplicationData } from "../../data/applicationStore";

export default function T07NotifikasiPetugas() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const { applications, loading, error } = useLiveApplicationData();
	const notifications = buildStaffNotifications(applications);
	const notificationState = useStaffNotificationState(notifications);
	const [filter, setFilter] = useState<"all" | "unread">("all");
	const visibleNotifications = filter === "unread"
		? notifications.filter((notification) => !notificationState.readKeys.has(notification.key))
		: notifications;
	const accountName = user?.name?.trim() || "Petugas";
	const accountInitials = accountName
		.split(/\s+/)
		.filter(Boolean)
		.map((part) => part[0])
		.join("")
		.slice(0, 2)
		.toUpperCase();

	function openApplication(applicationId: string) {
		navigate("/T03VerifikasiDokumen", { state: { applicationId } });
	}

	return (
		<div className="min-h-screen bg-[#F7F8FB]">
			<div className="flex min-h-screen">
				<aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-7 md:flex">
					<Link to="/T01DashboardPetugas" className="mb-9 flex items-center gap-3 px-2">
						<span className="rounded-lg bg-blue-600 px-2 py-0.5 text-[22px] font-bold text-white">✓</span>
						<span className="text-base font-bold text-[#102B60]">TALITI</span>
					</Link>
					<p className="mb-3 px-3 text-[10px] font-bold text-slate-500">MENU UTAMA</p>
					<nav className="space-y-1">
						<Link to="/T01DashboardPetugas" className="block rounded-lg px-3 py-3 text-[13px] text-slate-600 hover:bg-slate-50 hover:text-blue-700">Dashboard</Link>
						<Link to="/T02AntreanPengajuan" className="block rounded-lg px-3 py-3 text-[13px] text-slate-600 hover:bg-slate-50 hover:text-blue-700">Pengajuan masuk</Link>
						<Link to="/T07NotifikasiPetugas" aria-current="page" className="flex items-center justify-between rounded-lg bg-blue-50 px-3 py-3 text-[13px] font-bold text-blue-700">
							<span>Notifikasi</span>
							{notificationState.unreadCount > 0 && <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[11px]">{notificationState.unreadCount}</span>}
						</Link>
					</nav>
					<p className="mb-3 mt-9 px-3 text-[10px] font-bold text-slate-500">AKUN</p>
					<nav className="space-y-1">
						<Link to="/T08ProfilPetugas" className="block rounded-lg px-3 py-3 text-[13px] text-slate-600 hover:bg-slate-50 hover:text-blue-700">Profil saya</Link>
						<Link to="/T09PengaturanPetugas" className="block rounded-lg px-3 py-3 text-[13px] text-slate-600 hover:bg-slate-50 hover:text-blue-700">Pengaturan</Link>
						<Link to="/T10KeluarPetugas" className="mt-4 block rounded-lg px-3 py-3 text-[13px] text-red-700 hover:bg-red-50">Keluar</Link>
					</nav>
					<div className="mt-auto rounded-xl bg-slate-50 p-4">
						<p className="text-[13px] font-bold text-slate-900">Butuh bantuan?</p>
						<p className="mt-1 text-[11px] leading-5 text-slate-500">Hubungi pengelola instansi.</p>
					</div>
				</aside>

				<main className="min-w-0 flex-1">
					<header className="relative z-20 flex min-h-[72px] items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-8">
						<div className="min-w-0">
							<p className="text-xs text-slate-500">Ruang kerja Petugas</p>
							<p className="mt-1 truncate text-sm font-semibold text-slate-800">{accountName}</p>
						</div>
						<div className="flex shrink-0 items-center gap-3">
							<StaffNotificationMenu
								notifications={notifications}
								readKeys={notificationState.readKeys}
								unreadCount={notificationState.unreadCount}
								loading={loading}
								error={error}
								onToggleRead={notificationState.toggleRead}
								onMarkAllRead={notificationState.markAllRead}
							/>
							<Link to="/T08ProfilPetugas" aria-label="Buka profil Petugas" className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
								{accountInitials || "PT"}
							</Link>
						</div>
					</header>

					<section className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
						<div className="mb-7">
							<p className="text-xs text-slate-500">Petugas / Notifikasi</p>
							<div className="mt-3 flex flex-wrap items-start justify-between gap-4">
								<div>
									<h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Pusat notifikasi</h1>
									<p className="mt-2 text-sm text-slate-600">Pembaruan terbaru untuk pengajuan layanan KK dan KIA.</p>
								</div>
								<button
									type="button"
									disabled={notificationState.unreadCount === 0}
									onClick={notificationState.markAllRead}
									className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:text-slate-400"
								>
									Tandai semua dibaca
								</button>
							</div>
						</div>

						<div className="mb-5 flex flex-wrap items-center justify-between gap-3">
							<div className="inline-flex rounded-lg border border-slate-200 bg-white p-1" role="group" aria-label="Filter notifikasi">
								<button
									type="button"
									aria-pressed={filter === "all"}
									onClick={() => setFilter("all")}
									className={`rounded-md px-4 py-2 text-xs font-bold ${filter === "all" ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:text-slate-800"}`}
								>
									Semua ({notifications.length})
								</button>
								<button
									type="button"
									aria-pressed={filter === "unread"}
									onClick={() => setFilter("unread")}
									className={`rounded-md px-4 py-2 text-xs font-bold ${filter === "unread" ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:text-slate-800"}`}
								>
									Belum dibaca ({notificationState.unreadCount})
								</button>
							</div>
							{loading && <span role="status" className="text-xs text-slate-500">Memperbarui data...</span>}
						</div>

						{error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

						{visibleNotifications.length > 0 ? (
							<div className="space-y-3">
								{visibleNotifications.map((notification) => (
									<StaffNotificationItem
										key={notification.key}
										notification={notification}
										unread={!notificationState.readKeys.has(notification.key)}
										onToggleRead={notificationState.toggleRead}
										onOpen={openApplication}
									/>
								))}
							</div>
						) : (
							<div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
								<p role="status" className="text-sm font-semibold text-slate-700">
									{loading
										? "Memuat pengajuan terbaru..."
										: filter === "unread"
											? "Tidak ada notifikasi belum dibaca."
											: "Belum ada notifikasi dari pengajuan KK atau KIA."}
								</p>
								<p className="mt-2 text-xs text-slate-500">Notifikasi akan muncul saat pengajuan nyata tersedia di database.</p>
							</div>
						)}

						<p className="mt-5 text-xs text-slate-500">
							Menampilkan {visibleNotifications.length} dari {notifications.length} notifikasi pengajuan · Waktu WIB
						</p>
					</section>
				</main>
			</div>
		</div>
	);
}
