import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { updateApplicationStatus, useApplicationData } from "../../data/applicationStore";
import { getErrorMessage, reportApiError } from "../../data/api";
export default () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { applications } = useApplicationData();
	const applicationId = (location.state as { applicationId?: string } | null)?.applicationId;
	const application = applications.find((item) => item.id === applicationId);
	const [error, setError] = useState("");
	const [saving, setSaving] = useState(false);

	async function requestCorrection() {
		if (!applicationId) {
			setError("Pilih permohonan dari antrean sebelum meminta perbaikan.");
			return;
		}
		setSaving(true);
		try {
			const response = await updateApplicationStatus(applicationId, "Kurang");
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
				<div className="flex flex-col items-center self-stretch bg-slate-900 py-[485px]">
					<div className="flex flex-col items-start bg-white w-[568px] py-[23px] px-7 rounded-2xl">
						<div className="flex justify-between items-start self-stretch py-[9px] mb-[23px]">
							<span className="text-gray-900 text-2xl font-bold" >
								Kirim permintaan perbaikan?
							</span>
							<span className="text-slate-500 text-[22px]" >
								×
							</span>
						</div>
						<span className="text-slate-600 text-[13px] font-bold mb-[21px]" >
							{application ? `${application.id} · ${application.applicantName}` : "Permohonan"}
						</span>
						<span className="text-slate-500 text-sm w-[489px] mb-[41px]" >
							Pelamar akan menerima notifikasi beserta catatan dan dapat mengunggah ulang berkas terkait.
						</span>
						<div className="flex flex-col items-start self-stretch bg-orange-50 py-[19px] pl-4 mb-[22px] rounded-lg border border-solid border-orange-200">
							<span className="text-orange-800 text-[13px] font-bold mb-[9px]" >
								Surat Domisili · Perlu diperbaiki
							</span>
							<span className="text-orange-800 text-[13px] mb-[19px]" >
								“Cap kelurahan tidak jelas”
							</span>
							<span className="text-orange-800 text-xs" >
								Foto Lokasi Usaha · Belum diunggah
							</span>
						</div>
						<span className="text-slate-500 text-xs mb-[33px]" >
							Dokumen yang telah Lengkap tidak perlu diunggah ulang.
						</span>
						<div className="flex items-center self-stretch gap-4">
							<button className="flex flex-col shrink-0 items-start bg-white text-left py-3 px-[62px] rounded-[7px] border border-solid border-[#DFE6F0]"
								onClick={()=>navigate("/T03VerifikasiDokumen", { state: { applicationId } })}>
								<span className="text-slate-700 text-xs font-bold" >
									Batal
								</span>
							</button>
							<button disabled={saving} className="flex flex-1 flex-col items-center bg-blue-600 text-left py-3 rounded-[7px] border-0 disabled:opacity-50"
								onClick={requestCorrection}>
								<span className="text-white text-xs font-bold" >
									{saving ? "Mengirim..." : "Kirim permintaan perbaikan"}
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