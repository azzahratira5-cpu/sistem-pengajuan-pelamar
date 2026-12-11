import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PublicHome from './pages/PublicHome';
import A01MasukPelamar from './pages/A01MasukPelamar';
import A02DaftarPelamar from './pages/A02DaftarPelamar';
import A03LupaKataSandi from './pages/A03LupaKataSandi';
import A05AturUlangKataSandi from './pages/A05AturUlangKataSandi';
import A06MasukPetugas from './pages/A06MasukPetugas';
import P01DashboardPelamar from './pages/P01DashboardPelamar';
import P02KatalogLayanan from './pages/P02KatalogLayanan';
import P03FormPengajuanLengkap from './pages/P03FormPengajuanLengkap';
import P04TinjauDanKirimPengajuan from './pages/P04TinjauDanKirimPengajuan';
import P05RiwayatPengajuan from './pages/P05RiwayatPengajuan';
import P06DetailDanPerbaikanDokumen from './pages/P06DetailDanPerbaikanDokumen';
import P07PengajuanLengkap from './pages/P07PengajuanLengkap';
import P08NotifikasiPelamar from './pages/P08NotifikasiPelamar';
import P09ProfilPelamar from './pages/P09ProfilPelamar';
import P10PengaturanPelamar from './pages/P10PengaturanPelamar';
import P12DetailMenungguPemeriksaan from './pages/P12DetailMenungguPemeriksaan';
import P13DetailPengajuanDitolak from './pages/P13DetailPengajuanDitolak';
import P14KonfirmasiPengajuan from './pages/P14KonfirmasiPengajuan';
import T01DashboardPetugas from './pages/T01DashboardPetugas';
import T02AntreanPengajuan from './pages/T02AntreanPengajuan';
import T03VerifikasiDokumen from './pages/T03VerifikasiDokumen';
import T04PratinjauDokumen from './pages/T04PratinjauDokumen';
import T05KonfirmasiPersetujuan from './pages/T05KonfirmasiPersetujuan';
import T06KonfirmasiPenolakan from './pages/T06KonfirmasiPenolakan';
import T07NotifikasiPetugas from './pages/T07NotifikasiPetugas';
import T08ProfilPetugas from './pages/T08ProfilPetugas';
import T09PengaturanPetugas from './pages/T09PengaturanPetugas';
import T10KeluarPetugas from './pages/T10KeluarPetugas';
import T11KonfirmasiPermintaanPerbaikan from './pages/T11KonfirmasiPermintaanPerbaikan';
import { AuthProvider, LogoutRoute, RequireRole } from './auth/AuthContext';
function ApiErrorNotice() {
	const [message, setMessage] = useState("");

	useEffect(() => {
		const showError = (event: Event) => {
			const detail = (event as CustomEvent<string>).detail;
			setMessage(typeof detail === "string" ? detail : "Terjadi kesalahan saat menghubungi backend.");
		};
		window.addEventListener("portal-api-error", showError);
		return () => window.removeEventListener("portal-api-error", showError);
	}, []);

	if (!message) return null;
	return (
		<div role="alert" className="fixed inset-x-4 top-4 z-50 mx-auto flex max-w-3xl items-center justify-between gap-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 shadow-lg">
			<span>{message}</span>
			<button type="button" className="font-bold" onClick={() => setMessage("")}>Tutup</button>
		</div>
	);
}
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
		<ApiErrorNotice />
        <Routes>
			<Route path="/logout" element={<LogoutRoute />} />
			<Route path="/" element={<PublicHome />} />
			<Route path="/A01MasukPelamar" element={<A01MasukPelamar />} />
			<Route path="/A02DaftarPelamar" element={<A02DaftarPelamar />} />
			<Route path="/A03LupaKataSandi" element={<A03LupaKataSandi />} />
			<Route path="/A05AturUlangKataSandi" element={<A05AturUlangKataSandi />} />
			<Route path="/A06MasukPetugas" element={<A06MasukPetugas />} />
			<Route path="/A07GagalMasukPelamar" element={<Navigate to="/A01MasukPelamar" replace />} />
			<Route path="/A08GagalMasukPetugas" element={<Navigate to="/A06MasukPetugas" replace />} />
			<Route path="/P01DashboardPelamar" element={<RequireRole role="applicant"><P01DashboardPelamar /></RequireRole>} />
			<Route path="/P02KatalogLayanan" element={<RequireRole role="applicant"><P02KatalogLayanan /></RequireRole>} />
			<Route path="/P03FormPengajuanLengkap" element={<RequireRole role="applicant"><P03FormPengajuanLengkap /></RequireRole>} />
			<Route path="/P04TinjauDanKirimPengajuan" element={<RequireRole role="applicant"><P04TinjauDanKirimPengajuan /></RequireRole>} />
			<Route path="/P05RiwayatPengajuan" element={<RequireRole role="applicant"><P05RiwayatPengajuan /></RequireRole>} />
			<Route path="/P06DetailDanPerbaikanDokumen" element={<RequireRole role="applicant"><P06DetailDanPerbaikanDokumen /></RequireRole>} />
			<Route path="/P07PengajuanLengkap" element={<RequireRole role="applicant"><P07PengajuanLengkap /></RequireRole>} />
			<Route path="/P08NotifikasiPelamar" element={<RequireRole role="applicant"><P08NotifikasiPelamar /></RequireRole>} />
			<Route path="/P09ProfilPelamar" element={<RequireRole role="applicant"><P09ProfilPelamar /></RequireRole>} />
			<Route path="/P10PengaturanPelamar" element={<RequireRole role="applicant"><P10PengaturanPelamar /></RequireRole>} />
			<Route path="/P12DetailMenungguPemeriksaan" element={<RequireRole role="applicant"><P12DetailMenungguPemeriksaan /></RequireRole>} />
			<Route path="/P13DetailPengajuanDitolak" element={<RequireRole role="applicant"><P13DetailPengajuanDitolak /></RequireRole>} />
			<Route path="/P14KonfirmasiPengajuan" element={<RequireRole role="applicant"><P14KonfirmasiPengajuan /></RequireRole>} />
			<Route path="/T01DashboardPetugas" element={<RequireRole role="staff"><T01DashboardPetugas /></RequireRole>} />
			<Route path="/T02AntreanPengajuan" element={<RequireRole role="staff"><T02AntreanPengajuan /></RequireRole>} />
			<Route path="/T03VerifikasiDokumen" element={<RequireRole role="staff"><T03VerifikasiDokumen /></RequireRole>} />
			<Route path="/T04PratinjauDokumen" element={<RequireRole role="staff"><T04PratinjauDokumen /></RequireRole>} />
			<Route path="/T05KonfirmasiPersetujuan" element={<RequireRole role="staff"><T05KonfirmasiPersetujuan /></RequireRole>} />
			<Route path="/T06KonfirmasiPenolakan" element={<RequireRole role="staff"><T06KonfirmasiPenolakan /></RequireRole>} />
			<Route path="/T07NotifikasiPetugas" element={<RequireRole role="staff"><T07NotifikasiPetugas /></RequireRole>} />
			<Route path="/T08ProfilPetugas" element={<RequireRole role="staff"><T08ProfilPetugas /></RequireRole>} />
			<Route path="/T09PengaturanPetugas" element={<RequireRole role="staff"><T09PengaturanPetugas /></RequireRole>} />
			<Route path="/T10KeluarPetugas" element={<RequireRole role="staff"><T10KeluarPetugas /></RequireRole>} />
			<Route path="/T11KonfirmasiPermintaanPerbaikan" element={<RequireRole role="staff"><T11KonfirmasiPermintaanPerbaikan /></RequireRole>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
export default App;