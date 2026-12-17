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
	const [profileName, setProfileName] = useState(accountName);
	const [phone, setPhone] = useState("0813 9876 5432");
	const [photoName, setPhotoName] = useState("");
	const [saveMessage, setSaveMessage] = useState("");

	function cancelChanges() {
		setProfileName(accountName);
		setPhone("0813 9876 5432");
		setPhotoName("");
		setSaveMessage("");
	}

	function saveChanges() {
		setSaveMessage("Perubahan hanya disimpan pada tampilan demo ini; tidak dikirim ke server.");
	}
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/q8qayqt2_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T01DashboardPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/fug6w3q8_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T02AntreanPengajuan" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Pengajuan masuk</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[53px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/dqerwjui_expires_30_days.png"} 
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
						<div className="flex items-center self-stretch bg-blue-50 mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/lu27vrzq_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T08ProfilPetugas" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[302px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/bsjqhemb_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/f1w2u7vb_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T10KeluarPetugas" className="flex-1 self-stretch text-red-700 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Keluar</Link>
						</div>
					</div>
					<div className="flex flex-col bg-white w-[1192px] absolute top-0 right-[-32px] pt-4 gap-[15px]">
						<div className="flex items-center self-stretch mx-8">
							<span className="text-slate-600 text-sm" >
								Ruang kerja Petugas
							</span>
							<div className="flex-1 self-stretch">
							</div>
							<div className="flex shrink-0 items-center bg-[#F7F9FC] py-[11px] px-3 mr-[38px] gap-[11px] rounded-lg border border-solid border-[#DFE6F0]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/syyxkhgu_expires_30_days.png"} 
									className="w-5 h-5 rounded-lg object-fill"
								/>
								<span className="text-slate-500 text-xs" >
									Cari nama / ID pengajuan
								</span>
							</div>
							<div className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/101uext1_expires_30_days.png"} 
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
										{profileName}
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
					<div className="flex flex-1 flex-col items-start pb-[103px] mt-28">
						<span className="text-slate-500 text-xs mb-[18px]" >
							Petugas  /  Profil saya
						</span>
						<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
							Profil Petugas
						</span>
						<span className="text-slate-500 text-sm mb-[41px]" >
							Identitas petugas dan informasi unit layanan Anda.
						</span>
						<div className="flex items-center self-stretch gap-6">
							<div className="flex flex-1 flex-col items-start bg-white py-[29px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex items-start mb-[25px] ml-6">
									<div className="flex flex-col shrink-0 items-start bg-blue-100 text-left py-[18px] px-4 my-[1px] mr-[22px] rounded-[15px] border-0">
										<span className="text-blue-600 text-lg font-bold" >
											{accountInitials}
										</span>
									</div>
									<div className="flex flex-col shrink-0 items-start mr-[205px] gap-[5px]">
										<span className="text-[#102B60] text-[19px] font-bold mr-[66px]" >
											{profileName}
										</span>
										<span className="text-green-700 text-xs" >
											Petugas verifikasi · Akun aktif
										</span>
									</div>
									<div className="flex flex-col shrink-0 items-start mt-5 gap-2">
										<div className="flex gap-2 text-blue-600 text-xs font-bold">
											<label className="cursor-pointer">
												Ubah foto
												<input type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(event) => {
													const file = event.target.files?.[0];
													if (file && file.size <= 2 * 1024 * 1024) {
														setPhotoName(file.name);
														setSaveMessage("Foto hanya dipilih pada perangkat ini; demo belum mengunggahnya.");
													} else if (file) {
														setSaveMessage("Ukuran foto harus maksimal 2 MB.");
													}
												}} />
											</label>
											<button type="button" onClick={() => setPhotoName("")}>Hapus foto</button>
										</div>
										<span className="text-slate-500 text-[10px] mr-[25px]" >
											{photoName || "JPG/PNG · Maks. 2 MB"} · lokal saja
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
									<input aria-label="Nama lengkap" value={profileName} onChange={(event) => setProfileName(event.target.value)} className="w-[320px] bg-white py-3 px-3 text-xs text-slate-700 rounded-[7px] border border-solid border-[#DFE6F0]" />
									<input aria-label="Nomor telepon" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className="w-[290px] bg-white py-3 px-3 text-xs text-slate-700 rounded-[7px] border border-solid border-[#DFE6F0]" />
								</div>
								<span className="text-slate-600 text-xs mb-2 ml-6" >
									Email
								</span>
								<input aria-label="Email" readOnly value="rina@instansi.go.id" className="w-[680px] bg-slate-100 py-3 px-3 mb-[7px] ml-6 rounded-[7px] border border-solid border-[#DFE6F0] text-xs text-slate-500" />
								<span className="text-green-700 text-[11px] mb-[22px] ml-6" >
									Email terverifikasi  ✓
								</span>
								<div className="flex justify-between items-center self-stretch mb-2 ml-6">
									<span className="text-slate-600 text-xs" >
										ID Petugas
									</span>
									<span className="text-slate-600 text-xs" >
										Peran
									</span>
									<div className="w-[60px] h-[17px]">
									</div>
								</div>
								<div className="flex items-center self-stretch mb-11 ml-6 mr-11 gap-[26px]">
									<div className="flex flex-col shrink-0 items-start bg-slate-100 py-3 pl-3 pr-[257px] rounded-[7px] border border-solid border-[#DFE6F0]">
										<span className="text-slate-500 text-xs" >
											PTG-0018
										</span>
									</div>
									<div className="flex flex-col shrink-0 items-start bg-slate-100 py-3 pl-3 pr-[214px] rounded-[7px] border border-solid border-[#DFE6F0]">
										<span className="text-slate-500 text-xs" >
											Petugas verifikasi
										</span>
									</div>
								</div>
								<span className="text-slate-600 text-xs mb-2 ml-6" >
									Unit layanan
								</span>
								<div className="flex flex-col items-start bg-slate-100 py-3 pl-3 pr-[507px] mb-11 ml-6 rounded-[7px] border border-solid border-[#DFE6F0]">
									<span className="text-slate-500 text-xs" >
										Unit Pelayanan Administrasi
									</span>
								</div>
								<div className="flex flex-col items-end self-stretch">
									<div className="flex items-center mr-11 gap-4">
										<button type="button" className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-10 rounded-[7px] border border-solid border-[#DFE6F0]"
											onClick={cancelChanges}>
											<span className="text-slate-700 text-xs font-bold" >
												Batal
											</span>
										</button>
										<button type="button" className="flex flex-col shrink-0 items-start bg-blue-600 text-left py-[11px] px-8 rounded-[7px] border-0"
											onClick={saveChanges}>
											<span className="text-white text-xs font-bold" >
												Simpan perubahan
											</span>
										</button>
									</div>
								</div>
								{saveMessage && <p role="status" className="mt-4 ml-6 text-xs text-slate-600">{saveMessage}</p>}
							</div>
							<div className="flex flex-col shrink-0 items-start bg-blue-50 py-[25px] pl-5 pr-12 rounded-[10px] border border-solid border-blue-200">
								<span className="text-[#102B60] text-[17px] font-bold mb-5" >
									Akses sesuai penugasan
								</span>
								<span className="text-slate-600 text-[13px] w-[294px] mb-[61px]" >
									ID Petugas, peran, dan unit layanan hanya dapat diubah oleh pengelola instansi. Profil ini tidak menyediakan pendaftaran petugas mandiri.
								</span>
								<Link to="/T09PengaturanPetugas" className="text-blue-600 text-xs font-bold" >
									Kelola keamanan akun →
								</Link>
							</div>
						</div>
					</div>
					<div className="flex flex-col items-start bg-white w-[318px] absolute top-[73px] right-0 pt-5 rounded-[10px] border border-solid border-[#DFE6F0]" 
						style={{
							boxShadow: "0px 8px 24px #0F1E3A1C"
						}}>
						<span className="text-gray-900 text-[15px] font-bold mb-[7px] ml-5" >
							{profileName}
						</span>
						<span className="text-slate-500 text-[11px] mb-[9px] ml-5" >
							rina@instansi.go.id
						</span>
						<span className="text-blue-600 text-[11px] mb-5 ml-5" >
							Petugas verifikasi
						</span>
						<div className="self-stretch bg-slate-200 h-[1px] mb-5">
						</div>
						<Link to="/T08ProfilPetugas" className="text-slate-700 text-[13px] mb-[34px] ml-5" >
							Profil saya
						</Link>
						<Link to="/T09PengaturanPetugas" className="text-slate-700 text-[13px] mb-[34px] ml-5" >
							Pengaturan
						</Link>
						<span className="text-slate-700 text-[13px] mb-[34px] ml-5" >
							Pusat bantuan ↗
						</span>
						<Link to="/T10KeluarPetugas" className="text-red-700 text-[13px] mb-[46px] ml-5" >
							Keluar
						</Link>
					</div>
				</div>
			</div>
		</div>
	)
}