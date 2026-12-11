import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { updateApplicationStatus, useApplicationData } from "../../data/applicationStore";
import { getErrorMessage, reportApiError } from "../../data/api";
export default () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { applications } = useApplicationData();
	const applicationId = (location.state as { applicationId?: string } | null)?.applicationId;
	const application = applications.find((item) => item.id === applicationId);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	async function approveApplication() {
		if (!applicationId) {
			setError("Pilih permohonan dari antrean sebelum menyetujui.");
			return;
		}
		setSaving(true);
		try {
			const response = await updateApplicationStatus(applicationId, "Lengkap");
			if (response.emailNotificationError) reportApiError(new Error(response.emailNotificationError));
			navigate("/T01DashboardPetugas");
		} catch (requestError) {
			setError(getErrorMessage(requestError, "Status permohonan gagal diperbarui."));
		} finally {
			setSaving(false);
		}
	}
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#F7F8FB] overflow-hidden">
				<div className="flex flex-col items-center self-stretch bg-slate-900 py-[301px]">
					<div className="flex flex-col items-start bg-white w-[568px] pt-[19px] px-7 rounded-2xl" 
						style={{
							boxShadow: "0px 16px 48px #00000026"
						}}>
						<div className="flex justify-between items-start self-stretch py-[9px] mb-[25px]">
							<button className="flex flex-col shrink-0 items-start bg-green-100 text-left py-1 px-[13px] rounded-xl border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-green-800 text-[27px] font-bold" >
									✓
								</span>
							</button>
							<span className="text-slate-500 text-[22px]" >
								×
							</span>
						</div>
						<span className="text-gray-900 text-[25px] font-bold mb-3.5" >
							Setujui pengajuan ini?
						</span>
						<span className="text-slate-600 text-[13px] font-bold mb-5" >
							{application ? `${application.id} · ${application.applicantName}` : "Permohonan"}
						</span>
						<span className="text-slate-500 text-sm w-[478px] mb-[45px]" >
							Seluruh dokumen {application?.service ?? ""} dinyatakan Lengkap. Pelamar akan menerima notifikasi melalui email.
						</span>
						<div className="flex items-center mb-[58px] gap-3">
							<div className="flex flex-col shrink-0 items-center relative">
								<div className="bg-blue-600 w-[17px] h-[17px] rounded">
								</div>
								<span className="text-white text-xs font-bold absolute top-[-3px] right-[3px] left-[3px]" >
									✓
								</span>
							</div>
							<span className="text-slate-600 text-xs" >
								Saya telah memeriksa seluruh dokumen.
							</span>
						</div>
						<div className="flex items-center self-stretch mb-[43px] gap-4">
							<button className="flex flex-col shrink-0 items-start bg-white text-left py-3 px-[62px] rounded-[7px] border border-solid border-[#DFE6F0]"
								onClick={()=>navigate("/T03VerifikasiDokumen", { state: { applicationId } })}>
								<span className="text-slate-700 text-xs font-bold" >
									Batal
								</span>
							</button>
							<button disabled={saving} className="flex flex-1 flex-col items-center bg-blue-600 text-left py-3 rounded-[7px] border-0 disabled:opacity-50"
								onClick={approveApplication}>
								<span className="text-white text-xs font-bold" >
									{saving ? "Menyimpan..." : "Ya, setujui pengajuan"}
								</span>
							</button>
						</div>
						{error && <p role="alert" className="mb-5 text-sm text-red-700">{error}</p>}
					</div>
				</div>
			</div>
		</div>
	)
}