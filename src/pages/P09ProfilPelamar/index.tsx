import React, {useRef, useState} from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { getErrorMessage } from "../../data/api";
export default function P09ProfilPelamar() {
	const { user, updateProfile } = useAuth();
	const accountName = user?.name?.trim() || "Pelamar";
	const accountInitials = accountName.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const [phone, setPhone] = useState(user?.phone ?? "");
	const [address, setAddress] = useState(user?.address ?? "");
	const [savedProfile, setSavedProfile] = useState({phone: user?.phone ?? "", address: user?.address ?? ""});
	const [profileMessage, setProfileMessage] = useState("");
	const [savingProfile, setSavingProfile] = useState(false);
	const [photo, setPhoto] = useState<File | null>(null);
	const photoInput = useRef<HTMLInputElement>(null);
	const saveProfile = async () => {
		setSavingProfile(true);
		try {
			await updateProfile({ phone, address });
			setSavedProfile({phone, address});
			setProfileMessage("Informasi kontak berhasil disimpan.");
		} catch (error) {
			setProfileMessage(getErrorMessage(error, "Perubahan profil gagal disimpan."));
		} finally {
			setSavingProfile(false);
		}
	};
	const cancelProfile = () => {
		setPhone(savedProfile.phone); setAddress(savedProfile.address); setProfileMessage("Perubahan yang belum disimpan dibatalkan.");
	};
	return (
		<div className="min-h-screen bg-[#F7F8FB]">
			<div className="flex min-h-screen">
				<aside className="w-[248px] shrink-0 bg-white px-4 py-[29px]">
					<div className="mb-8 flex items-center gap-3">
						<div className="rounded-lg bg-blue-600 px-2 pt-0.5 text-[22px] font-bold text-white">✓</div>
						<span className="text-base font-bold text-[#102B60]">TALITI</span>
					</div>
					<div className="mb-8 rounded-[7px] bg-blue-50 px-3.5 py-[9px] text-[11px] font-bold text-blue-600">RUANG PELAMAR</div>
					<p className="mb-3 text-[10px] font-bold text-slate-500">MENU UTAMA</p>
					<Link to="/P01DashboardPelamar" className="mb-2 flex items-center rounded-lg px-3 py-[13px] text-[13px] text-slate-600 hover:bg-slate-50">Dashboard</Link>
					<Link to="/P02KatalogLayanan" className="mb-2 flex items-center rounded-lg px-3 py-[13px] text-[13px] text-slate-600 hover:bg-slate-50">Layanan tersedia</Link>
					<Link to="/P05RiwayatPengajuan" className="mb-8 flex items-center rounded-lg px-3 py-[13px] text-[13px] text-slate-600 hover:bg-slate-50">Riwayat pengajuan</Link>
					<p className="mb-3 text-[10px] font-bold text-slate-500">AKUN</p>
					<Link to="/P09ProfilPelamar" className="mb-2 flex items-center rounded-lg bg-blue-50 px-3 py-[13px] text-[13px] font-bold text-blue-600">Profil saya</Link>
					<Link to="/P10PengaturanPelamar" className="mb-[247px] flex items-center rounded-lg px-3 py-[13px] text-[13px] text-slate-600 hover:bg-slate-50">Pengaturan</Link>
					<div className="mb-6 rounded-[10px] bg-[#F7F9FC] p-4">
						<p className="mb-2 text-[13px] font-bold text-gray-900">Butuh bantuan?</p>
						<p className="mb-4 text-[11px] text-slate-500">Kami siap membantu Anda.</p>
						<p className="text-xs font-bold text-blue-600">Pusat bantuan ↗</p>
					</div>
					<Link to="/logout" className="block rounded-lg px-3 py-[13px] text-[13px] font-bold text-red-700">Keluar</Link>
				</aside>
				<main className="min-w-0 flex-1">
					<header className="flex h-[72px] items-center border-b border-[#DFE6F0] bg-white px-8">
						<span className="text-sm text-slate-600">Portal Pelamar</span>
						<div className="flex-1" />
						<Link to="/P05RiwayatPengajuan" className="mr-6 flex items-center gap-2 rounded-lg border border-[#DFE6F0] bg-[#F7F9FC] px-3 py-[11px] text-xs text-slate-500">
							Cari layanan / ID pengajuan
						</Link>
						<div className="flex items-center gap-3">
							<Link to="/P09ProfilPelamar" className="rounded-[10px] bg-blue-100 px-3 py-2 text-xs font-bold text-blue-600">{accountInitials}</Link>
							<div>
								<p className="text-[13px] font-bold text-gray-900">{accountName}</p>
								<p className="text-[11px] text-slate-500">Pelamar</p>
							</div>
						</div>
					</header>
					<section className="w-full px-8 pb-10 pt-8">
						<p className="mb-[18px] text-xs text-slate-500">Pelamar / Profil saya</p>
						<h1 className="mb-[7px] text-[28px] font-bold text-gray-900">Profil saya</h1>
						<p className="mb-4 text-sm text-slate-500">Pastikan informasi identitas dan kontak Anda selalu terbaru.</p>
						<p className="mb-4 text-xs text-blue-700">Demo lokal: perubahan profil hanya berlaku sementara di halaman ini.</p>
						<div className="rounded-[10px] border border-solid border-[#DFE6F0] bg-white p-6">
							<div className="mb-6 flex flex-wrap items-center justify-between gap-4">
								<div className="flex min-w-0 items-center gap-4">
									<button type="button" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[15px] border-0 bg-blue-100 text-lg font-bold text-blue-600" onClick={() => photoInput.current?.click()}>{accountInitials}</button>
									<div className="min-w-0">
										<p className="truncate text-[19px] font-bold text-[#102B60]">{accountName}</p>
										<p className="mt-1 text-xs text-green-700">Pelamar · Email akun terhubung</p>
									</div>
								</div>
								<div className="shrink-0 text-right">
									<div className="flex gap-3 text-xs font-bold text-blue-600">
										<button type="button" onClick={() => photoInput.current?.click()}>Ubah foto</button>
										<button type="button" onClick={() => { setPhoto(null); setProfileMessage("Foto dihapus dari tampilan demo lokal."); }}>Hapus foto</button>
									</div>
									<input ref={photoInput} type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" className="hidden" onChange={(event) => {
										const file = event.target.files?.[0];
										if (!file) return;
										if (!["image/jpeg", "image/png"].includes(file.type) || file.size > 2 * 1024 * 1024) { setProfileMessage("Pilih foto JPG/PNG maksimal 2 MB."); return; }
										setPhoto(file); setProfileMessage(`${file.name} dipilih sementara di demo lokal.`);
									}} />
									<p className="mt-2 text-[10px] text-slate-500">{photo ? `${photo.name} · dipilih lokal` : "JPG/PNG · Maks. 2 MB"}</p>
								</div>
							</div>
							<div className="mb-6 h-px bg-slate-200" />
							<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
								<label className="grid gap-2 text-xs text-slate-600">
									Nama lengkap
									<input aria-label="Nama lengkap (tidak dapat diubah)" value={accountName} readOnly disabled className="w-full rounded-[7px] border border-solid border-[#DFE6F0] bg-slate-100 px-3 py-3 text-xs text-slate-500" />
								</label>
								<label className="grid gap-2 text-xs text-slate-600">
									Nomor telepon
									<input aria-label="Nomor telepon" value={phone} onChange={(event) => setPhone(event.target.value)} className="w-full rounded-[7px] border border-solid border-[#DFE6F0] px-3 py-3 text-xs text-slate-700" />
								</label>
								<label className="grid gap-2 text-xs text-slate-600 md:col-span-2">
									Email
									<input aria-label="Email" value={user?.email ?? "Email belum terhubung"} readOnly disabled className="w-full rounded-[7px] border border-solid border-[#DFE6F0] bg-slate-100 px-3 py-3 text-xs text-slate-500" />
									<span className="text-[11px] text-green-700">Email akun terhubung untuk identitas dan komunikasi pengajuan.</span>
								</label>
								<label className="grid gap-2 text-xs text-slate-600">
									NIK
									<input aria-label="NIK" value="3273 •••• •••• 0012 · terkunci" readOnly disabled className="w-full rounded-[7px] border border-solid border-[#DFE6F0] bg-white px-3 py-3 text-xs text-slate-700" />
								</label>
								<label className="grid gap-2 text-xs text-slate-600">
									Peran
									<input aria-label="Peran" value="Pelamar" readOnly disabled className="w-full rounded-[7px] border border-solid border-[#DFE6F0] bg-slate-100 px-3 py-3 text-xs text-slate-500" />
								</label>
								<label className="grid gap-2 text-xs text-slate-600 md:col-span-2">
									Alamat
									<input aria-label="Alamat" value={address} onChange={(event) => setAddress(event.target.value)} className="w-full rounded-[7px] border border-solid border-[#DFE6F0] px-3 py-3 text-xs text-slate-700" />
								</label>
							</div>
							<div className="mt-6 flex flex-wrap justify-end gap-4">
								<button type="button" className="h-11 w-[180px] rounded-[7px] border border-solid border-[#DFE6F0] bg-white text-xs font-bold text-slate-700" onClick={cancelProfile}>Batal</button>
								<button type="button" disabled={savingProfile} className="h-11 w-[180px] rounded-[7px] border-0 bg-blue-600 text-xs font-bold text-white disabled:opacity-50" onClick={saveProfile}>{savingProfile ? "Menyimpan..." : "Simpan perubahan"}</button>
							</div>
							{profileMessage && <p className="mt-3 text-right text-xs text-blue-700" role="status">{profileMessage}</p>}
						</div>
					</section>
				</main>
			</div>
		</div>
	)
}