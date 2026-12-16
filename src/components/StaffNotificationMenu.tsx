import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Application } from "../data/applicationStore";

export type StaffNotification = {
	key: string;
	applicationId: string;
	title: string;
	description: string;
	createdAt: string;
	service: "KK" | "KIA";
};

const READ_NOTIFICATIONS_KEY = "taliti-staff-read-notifications";
const ACTIVE_SERVICES = new Set(["KK", "KIA"]);

export function buildStaffNotifications(applications: Application[]): StaffNotification[] {
	return applications
		.filter((application) => application.status !== "Draft" && ACTIVE_SERVICES.has(application.service))
		.map((application) => {
			const service = application.service as StaffNotification["service"];
			const title = application.status === "Menunggu"
				? `Pengajuan baru dari ${application.applicantName}`
				: application.status === "Kurang"
					? `Dokumen perlu diperbaiki · ${application.applicantName}`
					: application.status === "Lengkap"
						? `Pengajuan lengkap · ${application.applicantName}`
						: `Pengajuan ditolak · ${application.applicantName}`;
			const statusText = application.status === "Menunggu"
				? "menunggu pemeriksaan"
				: application.status === "Kurang"
					? "memerlukan perbaikan dokumen"
					: application.status === "Lengkap"
						? "dinyatakan lengkap"
						: "ditolak";
			return {
				key: `${application.id}:${application.status}`,
				applicationId: application.id,
				title,
				description: `${application.id} · ${service} ${statusText}.`,
				createdAt: application.createdAt,
				service,
			};
		})
		.sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt));
}

function readStoredNotificationKeys() {
	try {
		const stored = window.localStorage.getItem(READ_NOTIFICATIONS_KEY);
		if (!stored) return [];
		const parsed: unknown = JSON.parse(stored);
		return Array.isArray(parsed) ? parsed.filter((key): key is string => typeof key === "string") : [];
	} catch {
		return [];
	}
}

export function useStaffNotificationState(notifications: StaffNotification[]) {
	const [readKeys, setReadKeys] = useState<string[]>(readStoredNotificationKeys);
	const notificationKeys = notifications.map((notification) => notification.key);

	useEffect(() => {
		try {
			window.localStorage.setItem(READ_NOTIFICATIONS_KEY, JSON.stringify(readKeys));
		} catch (error) {
			console.warn("Notification read state could not be saved.", error);
		}
	}, [readKeys]);

	function toggleRead(key: string) {
		setReadKeys((current) => current.includes(key)
			? current.filter((readKey) => readKey !== key)
			: [...current, key]);
	}

	function markAllRead() {
		setReadKeys((current) => Array.from(new Set([...current, ...notificationKeys])));
	}

	const unreadCount = notifications.filter((notification) => !readKeys.includes(notification.key)).length;
	return { readKeys: new Set(readKeys), unreadCount, toggleRead, markAllRead };
}

function formatNotificationTime(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "Waktu tidak tersedia";
	return new Intl.DateTimeFormat("id-ID", {
		dateStyle: "medium",
		timeStyle: "short",
		timeZone: "Asia/Jakarta",
	}).format(date);
}

type NotificationItemProps = {
	notification: StaffNotification;
	unread: boolean;
	onToggleRead: (key: string) => void;
	onOpen: (applicationId: string) => void;
};

export function StaffNotificationItem({ notification, unread, onToggleRead, onOpen }: NotificationItemProps) {
	return (
		<article className={`rounded-xl border p-4 ${unread ? "border-blue-200 bg-blue-50/60" : "border-slate-200 bg-white"}`}>
			<div className="flex min-w-0 items-start gap-3">
				<span aria-hidden="true" className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${unread ? "bg-blue-600" : "bg-slate-300"}`} />
				<div className="min-w-0 flex-1">
					<p className={`break-words text-sm ${unread ? "font-bold text-slate-900" : "font-semibold text-slate-800"}`}>
						{notification.title}
					</p>
					<p className="mt-1 break-words text-xs leading-5 text-slate-600">{notification.description}</p>
					<time className="mt-2 block text-[11px] text-slate-500" dateTime={notification.createdAt}>
						{formatNotificationTime(notification.createdAt)} WIB
					</time>
				</div>
			</div>
			<div className="mt-3 flex flex-wrap items-center justify-end gap-x-4 gap-y-2 border-t border-slate-200/80 pt-3">
				<button type="button" onClick={() => onToggleRead(notification.key)} className="text-xs font-semibold text-slate-600 hover:text-blue-700">
					{unread ? "Tandai dibaca" : "Tandai belum dibaca"}
				</button>
				<button type="button" onClick={() => onOpen(notification.applicationId)} className="rounded-md bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700">
					Buka pengajuan
				</button>
			</div>
		</article>
	);
}

type StaffNotificationMenuProps = {
	notifications: StaffNotification[];
	readKeys: Set<string>;
	unreadCount: number;
	loading: boolean;
	error: string;
	onToggleRead: (key: string) => void;
	onMarkAllRead: () => void;
};

export function StaffNotificationMenu({
	notifications,
	readKeys,
	unreadCount,
	loading,
	error,
	onToggleRead,
	onMarkAllRead,
}: StaffNotificationMenuProps) {
	const [open, setOpen] = useState(false);
	const navigate = useNavigate();

	function openApplication(applicationId: string) {
		setOpen(false);
		navigate("/T03VerifikasiDokumen", { state: { applicationId } });
	}

	return (
		<div className="relative">
			<button
				type="button"
				aria-label={`Notifikasi, ${unreadCount} belum dibaca`}
				aria-expanded={open}
				onClick={() => setOpen((current) => !current)}
				className="relative flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
			>
				<svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8">
					<path strokeLinecap="round" strokeLinejoin="round" d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
				</svg>
				<span className="hidden sm:inline">Notifikasi</span>
				{unreadCount > 0 && <span className="min-w-5 rounded-full bg-blue-600 px-1.5 py-0.5 text-center text-[10px] font-bold text-white">{unreadCount}</span>}
			</button>
			{open && (
				<div role="dialog" aria-label="Notifikasi terbaru" className="absolute right-0 top-full z-50 mt-2 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
					<div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
						<div>
							<h2 className="text-sm font-bold text-slate-900">Notifikasi terbaru</h2>
							<p className="mt-0.5 text-[11px] text-slate-500">{unreadCount} belum dibaca</p>
						</div>
						<button type="button" disabled={unreadCount === 0} onClick={onMarkAllRead} className="text-xs font-semibold text-blue-700 hover:underline disabled:cursor-not-allowed disabled:text-slate-400">
							Tandai dibaca
						</button>
					</div>
					<div className="max-h-[min(65vh,24rem)] space-y-2 overflow-y-auto p-3">
						{error
							? <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>
							: loading && notifications.length === 0
								? <p role="status" className="p-5 text-center text-sm text-slate-500">Memuat notifikasi...</p>
								: notifications.length === 0
									? <p role="status" className="p-5 text-center text-sm text-slate-500">Belum ada notifikasi pengajuan.</p>
									: notifications.slice(0, 5).map((notification) => (
										<StaffNotificationItem
											key={notification.key}
											notification={notification}
											unread={!readKeys.has(notification.key)}
											onToggleRead={onToggleRead}
											onOpen={openApplication}
										/>
									))}
					</div>
					<div className="border-t border-slate-200 p-3">
						<Link to="/T07NotifikasiPetugas" onClick={() => setOpen(false)} className="block rounded-lg bg-slate-50 px-3 py-2.5 text-center text-xs font-bold text-blue-700 hover:bg-blue-50">
							Lihat semua notifikasi
						</Link>
					</div>
				</div>
			)}
		</div>
	);
}
