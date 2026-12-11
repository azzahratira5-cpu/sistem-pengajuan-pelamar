import React, { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { emailApplicationDocuments, useApplicationData } from "../../data/applicationStore";
import { getErrorMessage } from "../../data/api";

export default function P14KonfirmasiPengajuan() {
	const { user } = useAuth();
	const location = useLocation();
	const { applications, loading } = useApplicationData();
	const [emailMessage, setEmailMessage] = useState("");
	const [sendingEmail, setSendingEmail] = useState(false);
	const applicationId = (location.state as { applicationId?: string } | null)?.applicationId;
	const application = applications.find((item) => item.id === applicationId);
	if (loading) return <main className="p-8 text-center text-slate-600">Memuat detail permohonan...</main>;
	if (!application) return <Navigate to="/P03FormPengajuanLengkap" replace />;
	const submittedApplication = application;

	const receipt = [
		"BUKTI PENGAJUAN - SISTEM CHECKLIST",
		`ID permohonan: ${submittedApplication.id}`,
		`Layanan: ${submittedApplication.service}`,
		`Pemohon: ${submittedApplication.applicantName}`,
		`Email: ${user?.email ?? submittedApplication.applicantEmail}`,
		`Status: ${submittedApplication.status}`,
		`Tanggal pengajuan: ${new Date(submittedApplication.createdAt).toLocaleDateString("id-ID")}`,
	].join("\n");

	function downloadReceipt() {
		const file = new Blob([receipt], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(file);
		const link = document.createElement("a");
		link.href = url;
		link.download = `Bukti-Pengajuan-${submittedApplication.id}.txt`;
		link.click();
		window.setTimeout(() => URL.revokeObjectURL(url), 1000);
	}

	async function emailReceipt() {
		setSendingEmail(true);
		setEmailMessage("");
		try {
			const response = await emailApplicationDocuments(submittedApplication.id);
			setEmailMessage(response.message);
		} catch (error) {
			setEmailMessage(getErrorMessage(error, "Dokumen gagal dikirim ke email."));
		} finally {
			setSendingEmail(false);
		}
	}

	return (
		<main className="flex min-h-screen items-center justify-center bg-[#F7F8FB] px-5 py-10">
			<section className="w-full max-w-xl rounded-2xl bg-white p-8 text-center shadow-lg sm:p-12">
				<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-700">
					✓
				</div>
				<p className="mb-2 text-xs font-bold tracking-wider text-blue-600">PORTAL PELAMAR</p>
				<h1 className="mb-3 text-3xl font-bold text-gray-900">Pengajuan berhasil dikirim</h1>
				<p className="mb-6 text-slate-600">
					Terima kasih, {user?.name ?? "Pelamar"}. Pengajuan {submittedApplication.id} sudah masuk ke antrean petugas.
				</p>
				<p role="note" className="mb-8 rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
					Data tersimpan di browser ini saja, bukan database server. Sinkronisasi antarperangkat belum tersedia.
				</p>
				<div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
					<Link to="/P05RiwayatPengajuan" className="rounded-lg border border-[#DFE6F0] px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">
						Lihat riwayat pengajuan
					</Link>
					<button type="button" onClick={downloadReceipt} className="rounded-lg border border-blue-200 px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50">
						Unduh bukti pengajuan
					</button>
					<button type="button" disabled={sendingEmail} onClick={emailReceipt} className="rounded-lg border border-blue-200 px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50 disabled:opacity-50">
						{sendingEmail ? "Mengirim..." : "Kirim dokumen via email"}
					</button>
					<Link to="/P02KatalogLayanan" className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700">
						Ajukan layanan lain
					</Link>
				</div>
				{emailMessage && <p role="status" className="mt-4 text-sm text-blue-700">{emailMessage}</p>}
				<p className="mt-5 text-xs leading-5 text-slate-500">Dokumen lampiran asli dikirim langsung oleh server ke email akun Anda.</p>
			</section>
		</main>
	);
}
