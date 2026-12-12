import React, {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
export default () => {
	const { user } = useAuth();
	const accountName = user?.name?.trim() || "Petugas";
	const accountInitials = accountName.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
	const [input1, onChangeInput1] = useState('');
	const [zoom, setZoom] = useState(100);
	const [rotation, setRotation] = useState(0);
	const [reviewStatus, setReviewStatus] = useState("Kurang");
	const [comment, setComment] = useState("Cap kelurahan tidak jelas");
	const [reviewMessage, setReviewMessage] = useState("");
	const navigate = useNavigate();

	function downloadPreview() {
		const lines = [
			"CONTOH DOKUMEN",
			"KELURAHAN MELATI - KECAMATAN SUKAMAJU",
			"SURAT KETERANGAN DOMISILI",
			"Nomor: 0142 / SKD / XI / 2026",
			"Nama: Budi Santoso",
			"Keperluan: Pengajuan Izin Usaha",
			"Contoh pratinjau lokal - bukan dokumen unggahan asli.",
		];
		const stream = [
			"BT",
			"/F1 14 Tf",
			"50 760 Td",
			...lines.flatMap((line, index) => [
				`(${line.replace(/[\\()]/g, "\\$&")}) Tj`,
				...(index < lines.length - 1 ? ["0 -28 Td"] : []),
			]),
			"ET",
		].join("\n");
		const objects = [
			"<< /Type /Catalog /Pages 2 0 R >>",
			"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
			"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>",
			`<< /Length ${new TextEncoder().encode(stream).length} >>\nstream\n${stream}\nendstream`,
			"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
		];
		let content = "%PDF-1.4\n";
		const offsets = [0];
		objects.forEach((object, index) => {
			offsets.push(new TextEncoder().encode(content).length);
			content += `${index + 1} 0 obj\n${object}\nendobj\n`;
		});
		const xrefOffset = new TextEncoder().encode(content).length;
		content += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
		content += offsets.slice(1).map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
		content += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
		const url = URL.createObjectURL(new Blob([content], { type: "application/pdf" }));
		const link = document.createElement("a");
		link.href = url;
		link.download = "Domisili-preview-demo.pdf";
		link.click();
		window.setTimeout(() => URL.revokeObjectURL(url), 1000);
	}

	function saveReview() {
		setReviewMessage("Pemeriksaan diperbarui hanya pada tampilan demo ini; perubahan tidak tersimpan ke server.");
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/5ec11rgs_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T01DashboardPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Dashboard</Link>
						</div>
						<div className="flex items-center self-stretch bg-blue-50 mb-2 rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/84qz1hm5_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T02AntreanPengajuan" className="flex-1 self-stretch text-blue-600 bg-transparent text-[13px] font-bold py-[13px] mr-1 border-0 hover:text-blue-600">Pengajuan masuk</Link>
						</div>
						<div className="flex items-center self-stretch bg-white p-[13px] mb-[53px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/szp73vue_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/kswbehhn_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/T08ProfilPetugas" className="flex-1 self-stretch text-slate-600 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Profil saya</Link>
						</div>
						<div className="flex items-center self-stretch bg-white mb-[302px] rounded-lg">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/w5p3bidi_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/25hda70h_expires_30_days.png"} 
								className="w-5 h-5 ml-[13px] mr-3 rounded-lg object-fill"
							/>
							<Link to="/logout" className="flex-1 self-stretch text-red-700 bg-transparent text-[13px] py-[13px] mr-1 border-0 hover:text-blue-600">Keluar</Link>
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
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/0zyp0pg2_expires_30_days.png"} 
										className="w-5 h-5 rounded-lg object-fill"
									/>
									<span className="text-slate-500 text-xs" >
										Cari nama / ID pengajuan
									</span>
								</div>
								<div className="flex shrink-0 items-start bg-white p-2.5 mr-[23px] rounded-lg border border-solid border-[#DFE6F0]">
									<img
										src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yvEs3s53ft/80u7h4tc_expires_30_days.png"} 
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
						<div className="flex flex-col items-start self-stretch pb-[29px] mx-8">
							<span className="text-slate-500 text-xs mb-[18px]" >
								Petugas  /  Pengajuan masuk
							</span>
							<span className="text-gray-900 text-[28px] font-bold mb-[7px]" >
								Pratinjau dokumen
							</span>
							<span className="text-slate-500 text-sm mb-[41px]" >
								IU-2026-0142 · Budi Santoso · Izin Usaha
							</span>
							<div className="flex items-center self-stretch bg-white py-[13px] px-[18px] mb-[21px] rounded-[10px] border border-solid border-[#DFE6F0]">
								<div className="flex flex-col shrink-0 items-start gap-1.5">
									<span className="text-gray-900 text-sm font-bold mr-[97px]" >
										Domisili.pdf · demo
									</span>
									<span className="text-slate-500 text-[10px]" >
										PDF contoh · 1 halaman · dibuat lokal
									</span>
								</div>
								<div className="flex-1 self-stretch">
								</div>
								<div className="flex items-center mr-6 gap-2 text-slate-600 text-xs" aria-label="Kontrol pratinjau">
									<button type="button" onClick={() => setZoom((value) => Math.max(50, value - 10))} aria-label="Perkecil pratinjau">−</button>
									<span className="min-w-[38px] text-center">{zoom}%</span>
									<button type="button" onClick={() => setZoom((value) => Math.min(200, value + 10))} aria-label="Perbesar pratinjau">+</button>
									<button type="button" className="ml-2" onClick={() => setRotation((value) => (value + 90) % 360)}>Putar ↻</button>
									<button type="button" disabled aria-label="Halaman sebelumnya" className="ml-2 disabled:cursor-not-allowed">‹</button>
									<span>1 / 1</span>
									<button type="button" disabled aria-label="Halaman berikutnya" className="disabled:cursor-not-allowed">›</button>
								</div>
								<button className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[31px] mr-[13px] rounded-[7px] border border-solid border-[#DFE6F0]"
									type="button" onClick={downloadPreview}>
									<span className="text-slate-700 text-xs font-bold" >
										↓ Unduh
									</span>
								</button>
								<button className="flex flex-col shrink-0 items-start bg-white text-left py-[11px] px-[33px] rounded-[7px] border border-solid border-[#DFE6F0]"
									type="button" onClick={() => navigate("/T03VerifikasiDokumen")}>
									<span className="text-slate-700 text-xs font-bold" >
										Tutup ×
									</span>
								</button>
							</div>
							<div className="flex items-center self-stretch gap-6">
								<div className="flex flex-1 flex-col items-center bg-slate-200 py-[27px] rounded-[10px] overflow-auto">
									<div className="flex flex-col items-start bg-white w-[510px] pt-[26px] rounded-sm origin-top transition-transform" style={{ transform: `scale(${zoom / 100}) rotate(${rotation}deg)` }}>
										<span className="text-slate-500 text-[11px] font-bold mb-[27px] ml-[165px]" >
											CONTOH DOKUMEN
										</span>
										<span className="text-gray-900 text-[15px] font-bold w-[184px] mb-[22px] ml-10" >
											KELURAHAN MELATI\nKECAMATAN SUKAMAJU
										</span>
										<div className="self-stretch bg-slate-700 h-0.5 mb-[26px] mx-10">
										</div>
										<span className="text-gray-900 text-base font-bold mb-[11px] ml-[70px]" >
											SURAT KETERANGAN DOMISILI
										</span>
										<span className="text-slate-600 text-xs mb-8 ml-[108px]" >
											Nomor: 0142 / SKD / XI / 2026
										</span>
										<span className="text-slate-700 text-xs mb-10 ml-10" >
											Yang bertanda tangan di bawah ini menerangkan bahwa:
										</span>
										<span className="text-slate-700 text-[13px] w-[227px] mb-[51px] ml-10" >
											Nama                : Budi Santoso\nAlamat              : Jl. Melati No. 12\nKeperluan        : Pengajuan Izin Usaha
										</span>
										<span className="text-slate-700 text-xs w-[407px] mb-11 ml-10" >
											Surat keterangan ini digunakan sebagai dokumen pendukung pengajuan sesuai keperluan.
										</span>
										<div className="flex flex-col items-end self-stretch mb-[61px]">
											<span className="text-slate-500 text-[11px] w-[149px] mr-[104px]" >
												Bandung, 17 November 2026\nPetugas Kelurahan
											</span>
										</div>
									</div>
								</div>
								<div className="flex flex-col w-[342px] gap-6">
									<div className="flex flex-col items-start self-stretch bg-white py-[23px] pr-5 rounded-[10px] border border-solid border-[#DFE6F0]">
										<span className="text-[#102B60] text-lg font-bold mb-[17px] ml-5" >
											Surat Domisili
										</span>
										<button className="flex flex-col items-start bg-orange-50 text-left py-[5px] px-3 mb-[15px] ml-5 rounded-md border-0"
											type="button" onClick={() => setReviewStatus((status) => status === "Lengkap" ? "Kurang" : "Lengkap")}>
											<span className="text-orange-800 text-[11px] font-bold" >
												{reviewStatus}
											</span>
										</button>
										<span className="text-slate-500 text-xs mb-7 ml-5" >
											Opsional · Izin Usaha
										</span>
										<span className="text-slate-600 text-xs mb-2 ml-5" >
											Status pemeriksaan
										</span>
										<select
											value={reviewStatus}
											onChange={(event) => setReviewStatus(event.target.value)}
											className="self-stretch text-orange-800 bg-white text-xs py-[11px] px-3 mb-[23px] ml-5 rounded-[7px] border border-solid border-[#DFE6F0]"
										>
											<option>Kurang</option>
											<option>Lengkap</option>
											<option>Perlu perbaikan</option>
										</select>
										<span className="text-slate-600 text-xs mb-2.5 ml-5" >
											Komentar untuk Pelamar *
										</span>
										<textarea value={comment} onChange={(event) => setComment(event.target.value)} aria-label="Komentar untuk Pelamar" className="self-stretch min-h-[78px] text-orange-800 bg-[#FFFBF5] text-xs p-3 mb-[26px] ml-5 rounded-[7px] border border-solid border-orange-300 resize-y" />
										<button className="flex flex-col items-center self-stretch bg-blue-600 text-left py-[11px] ml-5 rounded-[7px] border-0"
											type="button" onClick={saveReview}>
											<span className="text-white text-xs font-bold" >
												Simpan pemeriksaan
											</span>
										</button>
										{reviewMessage && <p role="status" className="text-slate-600 text-[10px] mt-2 ml-5">{reviewMessage}</p>}
									</div>
									<div className="flex flex-col items-start self-stretch bg-blue-50 pt-[18px] rounded-[10px] border border-solid border-blue-200">
										<span className="text-[#102B60] text-[15px] font-bold mb-[18px] ml-5" >
											Detail berkas
										</span>
										<span className="text-slate-600 text-xs w-[211px] mb-[50px] ml-5" >
											Contoh untuk Budi Santoso\nFormat PDF · 1 halaman\nContoh pratinjau demo tersedia melalui Unduh.
										</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}