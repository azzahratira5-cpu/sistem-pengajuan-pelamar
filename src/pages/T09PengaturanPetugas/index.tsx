import React, {useState} from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
export default () => {
	const { user } = useAuth();
	const accountName = user?.name?.trim() || "Petugas";
	const accountInitials = accountName.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
	const [input7, onChangeInput7] = useState('');
	const [input8, onChangeInput8] = useState('');
	const [showCurrentPassword, setShowCurrentPassword] = useState(false);
	const [notificationTypes, setNotificationTypes] = useState([true, true, true]);
	const [channels, setChannels] = useState([true, false]);
	const [settingsMessage, setSettingsMessage] = useState("");

	function savePassword() {
		if (!input6 || !input7 || !input8) {
			setSettingsMessage("Isi kata sandi saat ini dan kedua kolom kata sandi baru.");
			return;
		}
		if (input7.length < 8 || !/[A-Z]/.test(input7) || !/[a-z]/.test(input7) || !/[0-9]/.test(input7)) {
			setSettingsMessage("Kata sandi baru belum memenuhi syarat minimal 8 karakter, huruf besar, huruf kecil, dan angka.");
			return;
		}
		if (input7 !== input8) {
			setSettingsMessage("Konfirmasi kata sandi baru tidak cocok.");
			return;
		}
		setSettingsMessage("Kata sandi tidak dikirim atau diubah: demo ini belum terhubung ke layanan akun.");
	}

	function savePreferences() {
		setSettingsMessage("Preferensi ini hanya berlaku selama tampilan demo terbuka; belum disimpan ke server.");
	}

	function cancelPasswordChanges() {
		onChangeInput6("");
		onChangeInput7("");
		onChangeInput8("");
		setSettingsMessage("");
	}

	function cancelPreferenceChanges() {
		setNotificationTypes([true, true, true]);
		setChannels([true, false]);
		setSettingsMessage("");
	}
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/vxksz5gc_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T01DashboardPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/on79km1n_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T02AntreanPengajuan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Pengajuan masuk</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[53px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/cd5fof5j_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/h3yot73m_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T08ProfilPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 mb-[302px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/xqd8pnzd_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T09PengaturanPetugas" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Pengaturan</Link>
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/ip4tkj9a_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T10KeluarPetugas" className="flex-1 self-stretch text-red-700 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Keluar</Link>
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/721i5cr1_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari nama / ID pengajuan
									</span>
								</div>
								<div className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/959i73us_expires_30_days.png"} 
										className="w-5 h-5 mr-[7px] rounded-lg object-fill"
									/>
									<span className="text-slate-600 text-[11px] mr-[17px]" >
										Notifikasi
									</span>
									<div className="bg-red-600 w-[7px] h-[7px] rounded">
									</div>
								</div>
								<div className="flex shrink-0 items-center bg-white py-[3px] rounded-lg">
									<Link to="/T08ProfilPetugas" className="flex flex-col shrink-0 items-start bg-blue-100 text-left py-2.5 px-[9px] mr-3 rounded-[10px] border-0">
										<span className="text-blue-600 text-xs font-bold" >
											{accountInitials}
										</span>
									</Link>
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
								Petugas  /  Pengaturan
							</span>
							<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
								Pengaturan Petugas
							</span>
							<span className="text-slate-500 text-sm mb-[41px]" >
								Atur keamanan akun dan notifikasi ruang kerja Anda.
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
										<input aria-label="Kata sandi saat ini" type={showCurrentPassword ? "text" : "password"} placeholder="Kata sandi saat ini" value={input6} onChange={(event) => onChangeInput6(event.target.value)} className="min-w-0 flex-1 text-slate-700 text-xs ml-3 outline-none" />
										<button type="button" className="text-blue-600 text-[10px] mr-[37px]" onClick={() => setShowCurrentPassword((shown) => !shown)}>{showCurrentPassword ? "Sembunyikan" : "Tampilkan"}</button>
									</div>
									<span className="text-slate-600 text-xs mb-2 ml-[22px]" >
										Kata sandi baru
									</span>
									<input
										type="password"
										autoComplete="new-password"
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
										type="password"
										autoComplete="new-password"
										placeholder="Ulangi kata sandi baru"
										value={input8}
										onChange={(event)=>onChangeInput8(event.target.value)}
										className="self-stretch text-slate-700 bg-white text-xs p-3 mb-[15px] mx-[22px] rounded-[7px] border border-solid border-[#DFE6F0]"
									/>
									<div className="flex items-center justify-end self-stretch mr-[22px] gap-3">
										<button type="button" className="bg-white text-slate-700 text-xs font-bold py-[11px] px-5 rounded-[7px] border border-solid border-[#DFE6F0]" onClick={cancelPasswordChanges}>Batal</button>
										<button type="button" className="flex flex-col items-start bg-blue-600 text-left py-[11px] px-[47px] rounded-[7px] border-0"
											onClick={savePassword}>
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
											Pengajuan masuk baru
										</span>
										<input aria-label="Notifikasi pengajuan masuk baru" type="checkbox" checked={notificationTypes[0]} onChange={(event) => setNotificationTypes((values) => values.map((value, index) => index === 0 ? event.target.checked : value))} className="h-5 w-9 cursor-pointer accent-blue-600" />
									</div>
									<div className="flex justify-between items-center self-stretch mb-[31px] mx-[22px]">
										<span className="text-slate-700 text-[13px]" >
											Dokumen revisi dari Pelamar
										</span>
										<input aria-label="Notifikasi dokumen revisi" type="checkbox" checked={notificationTypes[1]} onChange={(event) => setNotificationTypes((values) => values.map((value, index) => index === 1 ? event.target.checked : value))} className="h-5 w-9 cursor-pointer accent-blue-600" />
									</div>
									<div className="flex justify-between items-center self-stretch mb-[41px] mx-[22px]">
										<span className="text-slate-700 text-[13px]" >
											Pembaruan keputusan
										</span>
										<input aria-label="Notifikasi pembaruan keputusan" type="checkbox" checked={notificationTypes[2]} onChange={(event) => setNotificationTypes((values) => values.map((value, index) => index === 2 ? event.target.checked : value))} className="h-5 w-9 cursor-pointer accent-blue-600" />
									</div>
									<span className="text-slate-500 text-[10px] font-bold mb-[21px] ml-[22px]" >
										KANAL PENGIRIMAN
									</span>
									<div className="flex items-center self-stretch mb-[53px] mx-[22px]">
										<span className="text-slate-600 text-[13px] mr-[119px]" >
											Email
										</span>
										<input aria-label="Notifikasi melalui email" type="checkbox" checked={channels[0]} onChange={(event) => setChannels((values) => values.map((value, index) => index === 0 ? event.target.checked : value))} className="mr-[70px] h-5 w-9 cursor-pointer accent-blue-600" />
										<span className="text-slate-600 text-[13px]" >
											Browser
										</span>
										<div className="flex-1 self-stretch">
										</div>
										<input aria-label="Notifikasi melalui browser" type="checkbox" checked={channels[1]} onChange={(event) => setChannels((values) => values.map((value, index) => index === 1 ? event.target.checked : value))} className="h-5 w-9 cursor-pointer accent-blue-600" />
									</div>
									<div className="flex items-center justify-end self-stretch mr-[22px] gap-3">
										<button type="button" className="bg-white text-slate-700 text-xs font-bold py-[11px] px-5 rounded-[7px] border border-solid border-[#DFE6F0]" onClick={cancelPreferenceChanges}>Batal</button>
										<button type="button" className="flex flex-col items-start bg-blue-600 text-left py-[11px] px-12 rounded-[7px] border-0"
											onClick={savePreferences}>
											<span className="text-white text-xs font-bold" >
												Simpan preferensi
											</span>
										</button>
									</div>
								</div>
							</div>
							{settingsMessage && <p role="status" className="mb-4 text-xs text-slate-600">{settingsMessage}</p>}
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
									<button type="button" className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[42px] rounded-[7px] border border-solid border-[#DFE6F0]"
										onClick={() => setSettingsMessage("Menghentikan sesi perangkat lain memerlukan layanan akun dan tidak tersedia dalam demo ini.")}>
										<span className="text-slate-700 text-xs font-bold" >
											Keluar dari perangkat lain
										</span>
									</button>
								</div>
								<span className="text-slate-500 text-[11px] ml-[22px]" >
									Sesi akun lain dapat dihentikan tanpa keluar dari perangkat ini.
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}