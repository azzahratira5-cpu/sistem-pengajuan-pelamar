import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
export default function T10KeluarPetugas() {
	const navigate = useNavigate();
	const { user } = useAuth();
	const accountName = user?.name?.trim() || "Petugas";
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#F7F8FB] overflow-hidden">
				<div className="flex flex-col items-center self-stretch bg-slate-900 py-[335px]">
					<div className="flex flex-col items-start bg-white w-[568px] pt-[19px] px-7 rounded-2xl" 
						style={{
							boxShadow: "0px 16px 48px #00000026"
						}}>
						<div className="flex justify-between items-start self-stretch py-[9px] mb-[25px]">
							<button className="flex flex-col shrink-0 items-start bg-blue-50 text-left py-[5px] px-3 rounded-xl border-0"
								type="button" onClick={() => navigate("/T01DashboardPetugas")} aria-label="Kembali ke dashboard">
								<span className="text-blue-600 text-[26px] font-bold" >
									→
								</span>
							</button>
							<button type="button" onClick={() => navigate("/T01DashboardPetugas")} aria-label="Batal keluar" className="text-slate-500 text-[22px]" >
								×
							</button>
						</div>
						<span className="text-gray-900 text-[25px] font-bold mb-3.5" >
							Keluar dari akun?
						</span>
						<span className="text-slate-600 text-[13px] mb-[23px]" >
							Anda masuk sebagai {accountName} · Petugas.
						</span>
						<span className="text-slate-500 text-sm w-[463px] mb-[62px]" >
							Pastikan hasil pemeriksaan telah disimpan sebelum keluar. Anda dapat masuk kembali melalui portal Petugas.
						</span>
						<div className="flex items-center self-stretch mb-8 gap-4">
							<button type="button" className="flex flex-col shrink-0 items-start bg-white text-left py-3 px-[89px] rounded-[7px] border border-solid border-[#DFE6F0]"
								onClick={() => navigate("/T01DashboardPetugas")}>
								<span className="text-slate-700 text-xs font-bold" >
									Tetap di sini
								</span>
							</button>
							<button type="button" className="flex flex-col shrink-0 items-start bg-red-700 text-left py-3 px-[95px] rounded-[7px] border-0"
								onClick={() => navigate("/logout")}>
								<span className="text-white text-xs font-bold" >
									Ya, keluar
								</span>
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}