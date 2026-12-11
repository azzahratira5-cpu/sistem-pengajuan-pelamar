import React, {useState} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { updateApplicationStatus, useApplicationData } from "../../data/applicationStore";
import { getErrorMessage, reportApiError } from "../../data/api";
export default () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { applications } = useApplicationData();
	const applicationId = (location.state as { applicationId?: string } | null)?.applicationId;
	const application = applications.find((item) => item.id === applicationId);
	const [input1, onChangeInput1] = useState('');
	const [error, setError] = useState("");
	const [saving, setSaving] = useState(false);

	async function rejectApplication() {
		if (!applicationId) {
			setError("Pilih permohonan dari antrean sebelum menolak.");
			return;
		}
		setSaving(true);
		try {
			const response = await updateApplicationStatus(applicationId, "Ditolak");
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
				<div className="flex flex-col items-center self-stretch bg-slate-900 py-[241px]">
					<div className="flex flex-col items-start bg-white w-[568px] py-[19px] px-7 rounded-2xl" 
						style={{
							boxShadow: "0px 16px 48px #00000026"
						}}>
						<div className="flex justify-between items-start self-stretch py-[9px] mb-6">
							<button className="flex flex-col shrink-0 items-start bg-red-100 text-left py-[5px] px-[18px] rounded-xl border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-red-700 text-[26px] font-bold" >
									!
								</span>
							</button>
							<span className="text-slate-500 text-[22px]" >
								×
							</span>
						</div>
						<span className="text-gray-900 text-[25px] font-bold mb-3" >
							Tolak pengajuan ini?
						</span>
						<span className="text-slate-600 text-[13px] font-bold mb-[17px]" >
							{application ? `${application.id} · ${application.applicantName}` : "Permohonan"}
						</span>
						<span className="text-slate-500 text-[13px] mb-9" >
							Penolakan adalah keputusan akhir. Untuk kekurangan yang masih dapat dilengkapi, gunakan Minta perbaikan.
						</span>
						<span className="text-slate-600 text-xs mb-2" >
							Kategori alasan *
						</span>
						<input
							placeholder="Dokumen tidak sesuai persyaratan               ▾"
							value={input1}
							onChange={(event)=>onChangeInput1(event.target.value)}
							className="self-stretch text-slate-700 bg-white text-xs p-3 mb-5 rounded-[7px] border border-solid border-[#DFE6F0]"
						/>
						<span className="text-slate-600 text-xs mb-[9px]" >
							Alasan untuk Pelamar *
						</span>
						<div className="flex flex-col items-start self-stretch bg-white pt-[13px] pl-3 mb-2 rounded-[7px] border border-solid border-[#DFE6F0]">
							<span className="text-slate-700 text-xs w-[460px] mb-[37px]" >
								NPWP yang dilampirkan bukan milik pemohon. Identitas wajib sesuai dengan data pengajuan.
							</span>
						</div>
						<span className="text-slate-500 text-[10px] mb-[18px]" >
							Minimal 10 karakter · 88/500
						</span>
						<div className="flex items-center self-stretch gap-4">
							<button className="flex flex-col shrink-0 items-start bg-white text-left py-3 px-[62px] rounded-[7px] border border-solid border-[#DFE6F0]"
								onClick={()=>navigate("/T03VerifikasiDokumen", { state: { applicationId } })}>
								<span className="text-slate-700 text-xs font-bold" >
									Batal
								</span>
							</button>
							<button disabled={saving} className="flex flex-1 flex-col items-center bg-red-700 text-left py-3 rounded-[7px] border-0 disabled:opacity-50"
								onClick={rejectApplication}>
								<span className="text-white text-xs font-bold" >
									{saving ? "Menyimpan..." : "Ya, tolak pengajuan"}
								</span>
							</button>
						</div>
						{error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
					</div>
				</div>
			</div>
		</div>
	)
}