import React, {useState} from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
export default function P10PengaturanPelamar() {
	const { user, updateEmailNotifications, changePassword } = useAuth();
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const [input7, onChangeInput7] = useState('');
	const [input8, onChangeInput8] = useState('');
	const [currentPassword, setCurrentPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [preferences, setPreferences] = useState([true, true, true, user?.emailNotifications ?? true, true]);
	const [settingsMessage, setSettingsMessage] = useState("");
	const togglePreference = async (index: number) => {
		const nextEnabled = !preferences[index];
		setPreferences((current) => current.map((enabled, item) => item === index ? !enabled : enabled));
		if (index !== 3) return;
		try {
			await updateEmailNotifications(nextEnabled);
			setSettingsMessage("Preferensi notifikasi email tersimpan di server.");
		} catch (error) {
			setPreferences((current) => current.map((enabled, item) => item === index ? !enabled : enabled));
			setSettingsMessage(error instanceof Error ? error.message : "Preferensi email gagal disimpan.");
		}
	};
	const savePassword = async () => {
		if (!currentPassword || input7.length < 8 || !/[a-z]/.test(input7) || !/[A-Z]/.test(input7) || !/[0-9]/.test(input7)) {
			setSettingsMessage("Isi kata sandi saat ini dan gunakan minimal 8 karakter dengan huruf besar, kecil, dan angka.");
		} else if (input7 !== input8) {
			setSettingsMessage("Konfirmasi kata sandi baru belum cocok.");
		} else {
			try {
				await changePassword(currentPassword, input7);
				setCurrentPassword("");
				onChangeInput7("");
				onChangeInput8("");
				setSettingsMessage("Kata sandi berhasil diubah di server.");
			} catch (error) {
				setSettingsMessage(error instanceof Error ? error.message : "Kata sandi gagal diubah.");
			}
		}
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/xvifsiox_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P01DashboardPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/ffbh8dnp_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P02KatalogLayanan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Layanan tersedia</Link>
						</div>
						<div className="flex items-center self-stretch bg-white py-[13px] mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/xp5mzyhm_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P05RiwayatPengajuan" className="text-slate-600 text-[13px] hover:text-blue-600">Riwayat pengajuan</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[54px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/csuxpn37_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/xplr9mm0_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P09ProfilPelamar" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 mb-[247px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/pe2erqv0_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/P10PengaturanPelamar" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Pengaturan</Link>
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/wp57z76l_expires_30_days.png"} 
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/fya99anq_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari layanan / ID pengajuan
									</span>
								</Link>
								<Link to="/P08NotifikasiPelamar" className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/xenbz13m_expires_30_days.png"} 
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
						<div className="flex flex-col items-start self-stretch pb-[18px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Pelamar  /  Pengaturan
							</span>
							<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
								Pengaturan akun
							</span>
							<span className="text-slate-500 text-sm mb-[41px]" >
								Kelola keamanan akun dan preferensi notifikasi Anda.
							</span>
							<div className="flex items-center self-stretch mb-[25px] gap-6">
								<div className="flex flex-1 flex-col items-start bg-white py-[17px] rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-[#102B60] text-lg font-bold mb-3.5 ml-[22px]" >
										Keamanan akun
									</span>
									<span className="text-slate-600 text-[13px] mb-5 ml-[22px]" >
										Ubah kata sandi
									</span>
									<span className="text-slate-600 text-xs mb-2 ml-[22px]" >
										Kata sandi saat ini
									</span>
									<div className="flex justify-between items-center self-stretch bg-white py-3 mb-[30px] mx-[22px] rounded-[7px] border border-solid border-[#DFE6F0]">
										<input aria-label="Kata sandi saat ini" type={showPassword ? "text" : "password"} value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} placeholder="Kata sandi saat ini" className="text-slate-700 text-xs ml-3 bg-transparent outline-none" />
										<button type="button" className="text-blue-600 text-[10px] mr-[37px]" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Sembunyikan" : "Tampilkan"}</button>
									</div>
									<span className="text-slate-600 text-xs mb-2 ml-[22px]" >
										Kata sandi baru
									</span>
									<input
										type={showPassword ? "text" : "password"}
										placeholder="Masukkan kata sandi baru"
										value={input7}
										onChange={(event)=>onChangeInput7(event.target.value)}
										className="self-stretch text-slate-700 bg-white text-xs p-3 mb-[5px] mx-[22px] rounded-[7px] border border-solid border-[#DFE6F0]"
									/>
									<span className="text-slate-500 text-[11px] mb-[17px] ml-[22px]" >
										Minimal 8 karakter, huruf besar, kecil &amp; angka.
									</span>
									<span className="text-slate-600 text-xs mb-2 ml-[22px]" >
										Konfirmasi kata sandi baru
									</span>
									<input
										type={showPassword ? "text" : "password"}
										placeholder="Ulangi kata sandi baru"
										value={input8}
										onChange={(event)=>onChangeInput8(event.target.value)}
										className="self-stretch text-slate-700 bg-white text-xs p-3 mb-[15px] mx-[22px] rounded-[7px] border border-solid border-[#DFE6F0]"
									/>
									<div className="flex flex-col items-end self-stretch">
										<button type="button" className="flex flex-col items-start bg-blue-600 text-left py-[11px] px-[47px] mr-[22px] rounded-[7px] border-0" onClick={savePassword}>
											<span className="text-white text-xs font-bold" >
												Simpan kata sandi
											</span>
										</button>
									</div>
								</div>
								<div className="flex flex-1 flex-col items-start bg-white py-[17px] rounded-[10px] border border-solid border-[#DFE6F0]">
									<span className="text-[#102B60] text-lg font-bold mb-[27px] ml-[22px]" >
										Preferensi notifikasi
									</span>
									<span className="text-slate-500 text-[10px] font-bold mb-[19px] ml-[22px]" >
										JENIS PEMBARUAN
									</span>
									<div className="flex justify-between items-center self-stretch mb-[31px] mx-[22px]">
										<span className="text-slate-700 text-[13px]" >
											Perubahan status pengajuan
										</span>
										<button type="button" role="switch" aria-checked={preferences[0]} aria-label="Perubahan status pengajuan" onClick={() => togglePreference(0)} className={`shrink-0 py-[3px] rounded-[11px] ${preferences[0] ? "bg-blue-600 pl-[18px] pr-[3px]" : "bg-slate-300 pl-[3px] pr-[18px]"}`}><span className="block bg-white w-[15px] h-[15px] rounded-lg" /></button>
									</div>
									<div className="flex justify-between items-center self-stretch mb-[31px] mx-[22px]">
										<span className="text-slate-700 text-[13px]" >
											Komentar &amp; permintaan perbaikan
										</span>
										<button type="button" role="switch" aria-checked={preferences[1]} aria-label="Komentar dan permintaan perbaikan" onClick={() => togglePreference(1)} className={`shrink-0 py-[3px] rounded-[11px] ${preferences[1] ? "bg-blue-600 pl-[18px] pr-[3px]" : "bg-slate-300 pl-[3px] pr-[18px]"}`}><span className="block bg-white w-[15px] h-[15px] rounded-lg" /></button>
									</div>
									<div className="flex justify-between items-center self-stretch mb-[41px] mx-[22px]">
										<span className="text-slate-700 text-[13px]" >
											Hasil pengajuan lengkap
										</span>
										<button type="button" role="switch" aria-checked={preferences[2]} aria-label="Hasil pengajuan lengkap" onClick={() => togglePreference(2)} className={`shrink-0 py-[3px] rounded-[11px] ${preferences[2] ? "bg-blue-600 pl-[18px] pr-[3px]" : "bg-slate-300 pl-[3px] pr-[18px]"}`}><span className="block bg-white w-[15px] h-[15px] rounded-lg" /></button>
									</div>
									<span className="text-slate-500 text-[10px] font-bold mb-[21px] ml-[22px]" >
										KANAL PENGIRIMAN
									</span>
									<div className="flex items-center self-stretch mb-[53px] mx-[22px]">
										<span className="text-slate-600 text-[13px] mr-[119px]" >
											Email · {user?.email ?? "belum terhubung"}
										</span>
										<button type="button" role="switch" aria-checked={preferences[3]} aria-label="Kirim notifikasi email" onClick={() => togglePreference(3)} className={`shrink-0 py-[3px] mr-[70px] rounded-[11px] ${preferences[3] ? "bg-blue-600 pl-[18px] pr-[3px]" : "bg-slate-300 pl-[3px] pr-[18px]"}`}><span className="block bg-white w-[15px] h-[15px] rounded-lg" /></button>
										<span className="text-slate-600 text-[13px]" >
											Browser
										</span>
										<div className="flex-1 self-stretch">
										</div>
										<button type="button" role="switch" aria-checked={preferences[4]} aria-label="Kirim notifikasi browser" onClick={() => togglePreference(4)} className={`shrink-0 py-[3px] rounded-[11px] ${preferences[4] ? "bg-blue-600 pl-[18px] pr-[3px]" : "bg-slate-300 pl-[3px] pr-[18px]"}`}><span className="block bg-white w-[15px] h-[15px] rounded-lg" /></button>
									</div>
									<div className="flex flex-col items-end self-stretch">
										<span className="mr-[22px] text-slate-500 text-xs">Preferensi email disimpan otomatis ke server saat diubah.</span>
									</div>
								</div>
							</div>
							<div className="flex flex-col items-start self-stretch bg-white py-[21px] pr-[22px] mb-8 rounded-[10px] border border-solid border-[#DFE6F0]">
								<span className="text-[#102B60] text-[17px] font-bold mb-5 ml-[22px]" >
									Perangkat &amp; sesi aktif
								</span>
								<div className="flex justify-between items-center self-stretch mb-3.5 ml-[22px]">
									<div className="flex flex-col shrink-0 items-start gap-[7px]">
										<span className="text-gray-900 text-sm mr-[161px]" >
											Chrome · Windows
										</span>
										<span className="text-slate-500 text-xs" >
											Bandung, Indonesia · Aktif sekarang · Perangkat ini
										</span>
									</div>
									<button type="button" className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[42px] rounded-[7px] border border-solid border-[#DFE6F0]" onClick={() => setSettingsMessage("Demo lokal: sesi perangkat lain tidak dapat diakhiri tanpa layanan akun.")}>
										<span className="text-slate-700 text-xs font-bold" >
											Keluar dari perangkat lain
										</span>
									</button>
								</div>
								<span className="text-slate-500 text-[11px] ml-[22px]" >
									Sesi akun lain dapat dihentikan tanpa keluar dari perangkat ini.
								</span>
							</div>
							<div className="self-stretch text-xs text-blue-700" role="status">Demo lokal: pengaturan hanya disimpan sementara di tampilan ini, tidak dikirim ke server.</div>
							{settingsMessage && <div className="self-stretch text-xs text-blue-700" role="status">{settingsMessage}</div>}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}