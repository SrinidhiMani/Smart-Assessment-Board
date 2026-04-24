import jsPDF from "jspdf";

export function downloadCertificate({ studentName, subject, score, total, rank, certificateId }) {
  const doc = new jsPDF();
  doc.setFontSize(22);
  doc.text("Smart Assessment Board Certificate", 15, 25);
  doc.setFontSize(12);
  doc.text(`Certificate ID: ${certificateId}`, 15, 40);
  doc.text(`Student: ${studentName}`, 15, 50);
  doc.text(`Subject: ${subject}`, 15, 60);
  doc.text(`Score: ${score}/${total}`, 15, 70);
  doc.text(`Rank: ${rank}`, 15, 80);
  doc.text("Awarded for transparent and proctored assessment completion.", 15, 95);
  doc.save(`${certificateId}.pdf`);
}

