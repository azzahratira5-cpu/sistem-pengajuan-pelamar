import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function A08GagalMasukPetugas() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [rememberMe, setRememberMe] = useState(true);
	const [error, setError] = useState("Email atau kata sandi tidak sesuai. Coba kembali.");
	const navigate = useNavigate();

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		navigate("/A06MasukPetugas");
	}

	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#F7F8FB] overflow-hidden">
				<div className="flex items-center self-stretch">
					<div className="flex flex-col items-start bg-[#102B60] w-[600px] pt-[52px]">
						<div className="flex items-center mb-[107px] ml-14 gap-3.5">
							<div className="flex flex-col shrink-0 items-start bg-blue-600 pt-[1px] px-[9px] rounded-[10px]">
								<span className="text-white text-[28px] font-bold" >
									✓
								</span>
							</div>
							<span className="text-white text-[23px] font-bold" >
								TALITI
							</span>
						</div>
						<span className="text-[#A8C5FF] text-xs font-bold mb-[26px] ml-14" >
							RUANG KERJA PETUGAS
						</span>
						<span className="text-white text-[40px] font-bold w-[449px] mb-7 ml-14" >
							Verifikasi lebih terarah.\nPelayanan lebih baik.
						</span>
						<span className="text-[#CDDAF3] text-[17px] w-[435px] mb-[94px] ml-14" >
							Periksa setiap persyaratan, berikan catatan yang jelas, dan pantau seluruh pengajuan dalam satu tempat.
						</span>
						<div className="flex flex-col items-center self-stretch mb-[146px]">
							<div className="flex flex-col items-start bg-[#1B3970] w-[488px] pt-[25px] px-7 rounded-2xl">
								<span className="text-white text-[17px] font-bold mb-[29px]" >
									Alur verifikasi
								</span>
								<div className="self-stretch bg-[#385383] h-[1px] mb-[15px]">
								</div>
								<span className="text-[#E2EBFC] text-sm mb-[23px]" >
									01   Buka antrean pengajuan
								</span>
								<div className="self-stretch bg-[#385383] h-[1px] mb-[15px]">
								</div>
								<span className="text-[#E2EBFC] text-sm mb-[23px]" >
									02   Periksa dokumen &amp; beri catatan
								</span>
								<div className="self-stretch bg-[#385383] h-[1px] mb-[15px]">
								</div>
								<span className="text-[#E2EBFC] text-sm mb-[37px]" >
									03   Simpan hasil &amp; kirim keputusan
								</span>
							</div>
						</div>
						<span className="text-[#B7CAE9] text-[13px] mb-[75px] ml-14" >
							Aman • Transparan • Mudah dipantau
						</span>
					</div>
					<div className="flex flex-1 flex-col items-start bg-white pt-[49px]">
						<div className="flex flex-col items-end self-stretch mb-[117px]">
							<a href="mailto:bantuan@demo.id" className="text-blue-600 text-[13px] mr-[139px]" >
								Bantuan
							</a>
						</div>
						<span className="text-blue-600 text-xs font-bold mb-[17px] ml-[200px]" >
							PORTAL PETUGAS
						</span>
						<span className="text-gray-900 text-3xl font-bold mb-2 ml-[200px]" >
							Masuk sebagai Petugas
						</span>
						<span className="text-slate-500 text-sm mb-7 ml-[200px]" >
							Gunakan akun petugas yang telah terdaftar.
						</span>
						<div className="flex flex-col items-center self-stretch mb-[30px]">
							<div className="flex items-center bg-[#F7F9FC] py-1 rounded-lg">
								<Link to="/A07GagalMasukPelamar" className="text-slate-500 text-sm font-bold ml-[72px] mr-[97px]" >
									Pelamar
								</Link>
								<div className="flex flex-col shrink-0 items-start bg-white text-left py-2.5 px-[74px] mr-1 rounded-md border border-solid border-[#DFE6F0]">
									<span className="text-blue-600 text-sm font-bold" >
										Petugas
									</span>
								</div>
							</div>
						</div>
						<form onSubmit={handleSubmit} className="contents">
						<span className="text-gray-900 text-[13px] mb-2 ml-[200px]" >
							Email petugas
						</span>
						<div className="flex flex-col items-center self-stretch mb-6">
							<input type="email" autoComplete="username" required placeholder="nama@instansi.go.id" value={email} onChange={(event) => setEmail(event.target.value)} className="w-[430px] bg-white py-3.5 px-[15px] rounded-lg border border-solid border-[#DFE6F0] text-sm outline-none focus:border-blue-500" />
						</div>
						<span className="text-gray-900 text-[13px] mb-2 ml-[200px]" >
							Kata sandi
						</span>
						<div className="flex flex-col items-center self-stretch mb-[5px]">
							<div className="flex items-center bg-white text-left py-[13px] px-[15px] rounded-lg border border-solid border-red-600">
								<input type={showPassword ? "text" : "password"} autoComplete="current-password" required placeholder="Kata sandi" value={password} onChange={(event) => setPassword(event.target.value)} className="w-[290px] text-slate-500 text-sm outline-none" />
								<button type="button" className="text-blue-600 text-xs" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}>
									{showPassword ? "Sembunyikan" : "Tampilkan"}
								</button>
							</div>
						</div>
						<span role="alert" className="text-red-700 text-[11px] mb-[9px] ml-[200px]">!  {error}</span>
						<div className="flex flex-col items-center self-stretch mb-[31px]">
							<div className="flex items-center">
								<label className="flex items-center text-slate-500 text-xs mr-[180px]">
									<input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} className="mr-2.5 accent-blue-600" />
									Ingat saya
								</label>
								<Link to="/A03LupaKataSandi" className="text-blue-600 text-xs font-bold">Lupa kata sandi?</Link>
							</div>
						</div>
						<div className="flex flex-col items-center self-stretch mb-[26px]">
							<button type="submit" className="flex flex-col items-start bg-blue-600 text-left py-[13px] px-[136px] rounded-lg border-0">
								<span className="text-white text-sm font-bold" >
									Masuk ke ruang Petugas
								</span>
							</button>
						</div>
						</form>
						<div className="flex flex-col items-center self-stretch mb-36">
							<div className="flex flex-col items-start bg-blue-50 pt-[13px] pl-4 pr-[136px] rounded-lg">
								<span className="text-[#102B60] text-[13px] font-bold mb-[5px]" >
									Akses khusus petugas
								</span>
								<span className="text-slate-500 text-xs mb-7" >
									Pendaftaran dan perubahan peran dikelola instansi.
								</span>
							</div>
						</div>
						<div className="flex flex-col items-center self-stretch mb-[75px]">
							<div className="flex items-center">
								<span className="text-slate-500 text-xs mr-[137px]" >
									Bahasa Indonesia  ▾
								</span>
								<span className="text-slate-500 text-xs" >
									Privasi   ·   Ketentuan layanan
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}