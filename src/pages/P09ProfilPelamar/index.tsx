import React, {useRef, useState} from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { getErrorMessage } from "../../data/api";
export default function P09ProfilPelamar() {
	const { user, updateProfile } = useAuth();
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
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#F7F8FB] pr-8 overflow-hidden">
				<div className="flex items-start self-stretch relative">
					<div className="flex flex-col items-start bg-white w-[248px] py-[29px] px-4 mr-8">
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/gebds6zn_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/pi0hgt96_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-white py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/xxyn4jou_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-slate-600 text-[13px] hover:text-blue-600">Riwayat pengajuan</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/6oe556oz_expires_30_days.png"} 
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
						<div className="flex items-center self-stretch bg-blue-50 mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/rg5v5948_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[247px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/wkqe47fd_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/6qwtjg49_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/logout" className="flex-1 self-stretch text-red-700 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Keluar</Link>
						</div>
					</div>
					<div className="flex flex-col bg-white w-[1192px] absolute top-0 right-[-32px] pt-4 gap-[15px]">
						<div className="flex items-center self-stretch mx-8">
							<span className="text-slate-600 text-sm" >
								Portal Pelamar
							</span>
							<div className="flex-1 self-stretch">
							</div>
							<Link to="/P05RiwayatPengajuan" className="flex shrink-0 items-center bg-[#F7F9FC] py-[11px] px-3 mr-[38px] gap-[11px] rounded-lg border border-solid border-[#DFE6F0]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/nixy7rv9_expires_30_days.png"} 
									className="w-5 h-5 rounded-lg object-fill"
								/>
								<span className="text-slate-500 text-xs" >
									Cari layanan / ID pengajuan
								</span>
							</Link>
							<Link to="/P08NotifikasiPelamar" className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/0k7ojfpw_expires_30_days.png"} 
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
										BS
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
					<div className="flex flex-1 flex-col items-start pb-[103px] mt-28">
						<span className="text-slate-500 text-xs mb-[18px]" >
							Pelamar  /  Profil saya
						</span>
						<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
							Profil saya
						</span>
						<span className="text-slate-500 text-sm mb-[41px]" >
							Pastikan informasi identitas dan kontak Anda selalu terbaru.
						</span>
						<span className="text-blue-700 text-xs mb-4">Demo lokal: perubahan profil hanya berlaku sementara di halaman ini.</span>
						<div className="flex items-center self-stretch gap-6">
							<div className="flex flex-1 flex-col items-start bg-white py-[29px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex items-start mb-[25px] ml-6">
									<button type="button" className="flex flex-col shrink-0 items-start bg-blue-100 text-left py-[18px] px-4 my-[1px] mr-[22px] rounded-[15px] border-0" onClick={() => photoInput.current?.click()}>
										<span className="text-blue-600 text-lg font-bold" >
											BS
										</span>
									</button>
									<div className="flex flex-col shrink-0 items-start mr-[217px] gap-[5px]">
										<span className="text-[#102B60] text-[19px] font-bold mr-9" >
											{user?.name ?? "Pelamar"}
										</span>
										<span className="text-green-700 text-xs" >
											Pelamar · Email akun terhubung
										</span>
									</div>
									<div className="flex flex-col shrink-0 items-start mt-5 gap-2">
										<div className="flex gap-3 text-blue-600 text-xs font-bold">
											<button type="button" onClick={() => photoInput.current?.click()}>Ubah foto</button>
											<button type="button" onClick={() => { setPhoto(null); setProfileMessage("Foto dihapus dari tampilan demo lokal."); }}>Hapus foto</button>
										</div>
										<input ref={photoInput} type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" className="hidden" onChange={(event) => {
											const file = event.target.files?.[0];
											if (!file) return;
											if (!["image/jpeg", "image/png"].includes(file.type) || file.size > 2 * 1024 * 1024) { setProfileMessage("Pilih foto JPG/PNG maksimal 2 MB."); return; }
											setPhoto(file); setProfileMessage(`${file.name} dipilih sementara di demo lokal.`);
										}} />
										<span className="text-slate-500 text-[10px] mr-[25px]" >
											{photo ? `${photo.name} · dipilih lokal` : "JPG/PNG · Maks. 2 MB"}
										</span>
									</div>
								</div>
								<div className="self-stretch bg-slate-200 h-[1px] mb-[27px] mx-6">
								</div>
								<div className="flex justify-between items-center self-stretch mb-2 ml-6">
									<span className="text-slate-600 text-xs" >
										Nama lengkap
									</span>
									<span className="text-slate-600 text-xs" >
										Nomor telepon
									</span>
									<div className="w-20 h-[17px]">
									</div>
								</div>
								<div className="flex items-center self-stretch mb-[34px] ml-6 mr-11 gap-[26px]">
									<div className="flex-1 bg-white rounded-[7px] border border-solid border-[#DFE6F0]">
										<input aria-label="Nama lengkap (tidak dapat diubah)" value={user?.name ?? "Pelamar"} readOnly disabled className="w-full cursor-not-allowed bg-slate-100 text-slate-500 text-xs py-3 px-3 rounded-[7px]" />
									</div>
									<div className="flex-1 bg-white rounded-[7px] border border-solid border-[#DFE6F0]">
										<input aria-label="Nomor telepon" value={phone} onChange={(event) => setPhone(event.target.value)} className="w-full text-slate-700 text-xs py-3 px-3 rounded-[7px]" />
									</div>
								</div>
								<span className="text-slate-600 text-xs mb-2 ml-6" >
									Email
								</span>
								<div className="flex flex-col items-start bg-slate-100 py-3 pl-3 pr-[523px] mb-[7px] ml-6 rounded-[7px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs" >
										{user?.email ?? "Email belum terhubung"}
									</span>
								</div>
								<span className="text-green-700 text-[11px] mb-[22px] ml-6" >
									Email akun terhubung untuk notifikasi dan permintaan dokumen.
								</span>
								<div className="flex justify-between items-center self-stretch mb-2 ml-6">
									<span className="text-slate-600 text-xs" >
										NIK
									</span>
									<span className="text-slate-600 text-xs" >
										Peran
									</span>
									<div className="w-[18px] h-[17px]">
									</div>
								</div>
								<div className="flex items-center self-stretch mb-11 ml-6 mr-11 gap-[26px]">
									<div className="flex flex-col shrink-0 items-start bg-white py-3 pl-3 pr-[193px] rounded-[7px] border border-solid border-[#DFE6F0]">
										<span className="text-slate-700 text-xs" >
											3273 •••• •••• 0012 · terkunci
										</span>
									</div>
									<div className="flex flex-col shrink-0 items-start bg-slate-100 py-3 pl-3 pr-[268px] rounded-[7px] border border-solid border-[#DFE6F0]">
										<span className="text-slate-500 text-xs" >
											Pelamar
										</span>
									</div>
								</div>
								<span className="text-slate-600 text-xs mb-2 ml-6" >
									Alamat
								</span>
								<div className="w-[calc(100%-3rem)] bg-white mb-11 ml-6 rounded-[7px] border border-solid border-[#DFE6F0]">
									<input aria-label="Alamat" value={address} onChange={(event) => setAddress(event.target.value)} className="w-full text-slate-700 text-xs py-3 px-3 rounded-[7px]" />
								</div>
								<div className="flex flex-col items-end self-stretch">
									<div className="flex items-center mr-11 gap-4">
										<button type="button" className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-10 rounded-[7px] border border-solid border-[#DFE6F0]" onClick={cancelProfile}>
											<span className="text-slate-700 text-xs font-bold" >
												Batal
											</span>
										</button>
										<button type="button" disabled={savingProfile} className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-8 rounded-[7px] border-0 disabled:opacity-50" onClick={saveProfile}>
											<span className="text-white text-xs font-bold" >
												{savingProfile ? "Menyimpan..." : "Simpan perubahan"}
											</span>
										</button>
									</div>
									{profileMessage && <p className="mr-11 mt-3 text-xs text-blue-700" role="status">{profileMessage}</p>}
								</div>
							</div>
							<div className="flex flex-col shrink-0 items-start bg-blue-50 py-[25px] pl-5 pr-[69px] rounded-[10px] border border-solid border-blue-200">
								<span className="text-[#102B60] text-[17px] font-bold mb-5" >
									Data Anda terlindungi
								</span>
								<span className="text-slate-600 text-[13px] w-[273px] mb-[61px]" >
									Informasi profil digunakan untuk identitas pengajuan. Perubahan profil tidak mengubah dokumen pengajuan yang sudah dikirim.
								</span>
								<span className="text-blue-600 text-xs font-bold" >
									Kelola keamanan akun →
								</span>
							</div>
						</div>
					</div>
					<div className="flex flex-col items-start bg-white w-[318px] absolute top-[73px] right-0 pt-5 rounded-[10px] border border-solid border-[#DFE6F0]" 
						style={{
							boxShadow: "0px 8px 24px #0F1E3A1C"
						}}>
						<span className="text-gray-900 text-[15px] font-bold mb-[7px] ml-5" >
							{user?.name ?? "Pelamar"}
						</span>
						<span className="text-slate-500 text-[11px] mb-[9px] ml-5" >
							{user?.email ?? "Email belum terhubung"}
						</span>
						<span className="text-blue-600 text-[11px] mb-5 ml-5" >
							Pelamar
						</span>
						<div className="self-stretch bg-slate-200 h-[1px] mb-5">
						</div>
						<Link to="/P09ProfilPelamar" className="text-slate-700 text-[13px] mb-[34px] ml-5">Profil saya</Link>
						<Link to="/P10PengaturanPelamar" className="text-slate-700 text-[13px] mb-[34px] ml-5">Pengaturan</Link>
						<span className="text-slate-700 text-[13px] mb-[34px] ml-5" >
							Pusat bantuan ↗
						</span>
						<span className="text-red-700 text-[13px] mb-[46px] ml-5" >
							Keluar
						</span>
					</div>
				</div>
			</div>
		</div>
	)
}