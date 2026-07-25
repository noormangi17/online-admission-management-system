const PDFDocument = require('pdfkit');
const path = require('path');
const fs = require('fs');

// Generates an official admission form PDF and streams it directly to the HTTP response
const generateApplicationPDF = (application, course, res) => {
  const doc = new PDFDocument({ size: 'A4', margin: 40 });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename=${application.applicationId}.pdf`
  );

  doc.pipe(res);

  const p = application.personalInfo || {};
  const a = application.academicInfo || {};
  const year = new Date().getFullYear();

  // Header Box
  doc.rect(40, 40, 515, 65).stroke('#1e293b');
  doc.fontSize(16).font('Helvetica-Bold').fillColor('#0f172a').text('ADMISSION MANAGEMENT SYSTEM', 50, 48);
  doc.fontSize(9).font('Helvetica').fillColor('#475569').text('OFFICIAL ADMISSION APPLICATION FORM', 50, 68);
  doc.fontSize(8).text(`Academic Session ${year}-${year + 1} | Office of Admissions`, 50, 80);

  // System Tracking ID & Date
  doc.fontSize(9).font('Helvetica-Bold').fillColor('#0f172a').text(`Tracking ID: ${application.applicationId}`, 380, 50, { align: 'right' });
  doc.fontSize(8).font('Helvetica').fillColor('#334155').text(`Date: ${new Date(application.submittedAt).toLocaleDateString()}`, 380, 65, { align: 'right' });
  doc.text(`Status: ${application.status.toUpperCase()}`, 380, 80, { align: 'right' });

  let y = 115;

  // Section 1: Program Applied For
  doc.rect(40, y, 515, 35).fillAndStroke('#f8fafc', '#1e293b');
  doc.fontSize(10).font('Helvetica-Bold').fillColor('#0f172a').text('SECTION 1: PROGRAM APPLIED FOR', 48, y + 6);
  doc.fontSize(9).font('Helvetica').fillColor('#334155').text(`Course / Program: ${course?.courseName || 'N/A'}    |    Duration: ${course?.duration || 'N/A'}    |    Shift: Regular`, 48, y + 20);

  y += 45;

  // Section 2: Applicant Personal Details
  doc.rect(40, y, 515, 110).stroke('#1e293b');
  doc.fontSize(10).font('Helvetica-Bold').fillColor('#0f172a').text('SECTION 2: APPLICANT PERSONAL DETAILS', 48, y + 6);
  doc.moveTo(40, y + 20).lineTo(555, y + 20).stroke('#cbd5e1');

  // Photo Frame Box & Image Embedding
  doc.rect(460, y + 26, 85, 75).stroke('#334155');

  let imageLoaded = false;
  if (application.documents && application.documents.profilePhoto) {
    try {
      const relPath = application.documents.profilePhoto.replace(/^\//, '');
      const absPath = path.join(__dirname, '..', relPath);
      if (fs.existsSync(absPath)) {
        doc.image(absPath, 461, y + 27, { fit: [83, 73], align: 'center', valig: 'center' });
        imageLoaded = true;
      }
    } catch (err) {
      console.error("PDF image embed error:", err.message);
    }
  }

  if (!imageLoaded) {
    doc.fontSize(7).font('Helvetica').fillColor('#64748b').text('PASSPORT PHOTO', 465, y + 55, { width: 75, align: 'center' });
  }

  doc.fontSize(8.5).font('Helvetica-Bold').fillColor('#1e293b');
  doc.text(`Full Name:`, 48, y + 28); doc.font('Helvetica').text(`${p.fullName || 'N/A'}`, 120, y + 28);
  doc.font('Helvetica-Bold').text(`Father's Name:`, 48, y + 42); doc.font('Helvetica').text(`${p.fatherName || 'N/A'}`, 120, y + 42);
  doc.font('Helvetica-Bold').text(`Mother's Name:`, 48, y + 56); doc.font('Helvetica').text(`${p.motherName || 'N/A'}`, 120, y + 56);
  doc.font('Helvetica-Bold').text(`Date of Birth:`, 48, y + 70); doc.font('Helvetica').text(`${p.dob ? new Date(p.dob).toLocaleDateString() : 'N/A'}`, 120, y + 70);
  doc.font('Helvetica-Bold').text(`Gender:`, 48, y + 84); doc.font('Helvetica').text(`${p.gender || 'N/A'}`, 120, y + 84);

  doc.font('Helvetica-Bold').text(`Nationality:`, 260, y + 28); doc.font('Helvetica').text(`Pakistani`, 330, y + 28);
  doc.font('Helvetica-Bold').text(`CNIC / B-Form:`, 260, y + 42); doc.font('Helvetica').text(`${p.cnic || 'N/A'}`, 330, y + 42);
  doc.font('Helvetica-Bold').text(`Religion:`, 260, y + 56); doc.font('Helvetica').text(`Islam`, 330, y + 56);

  y += 120;

  // Section 3: Contact & Address
  doc.rect(40, y, 515, 60).stroke('#1e293b');
  doc.fontSize(10).font('Helvetica-Bold').fillColor('#0f172a').text('SECTION 3: CONTACT & ADDRESS DETAILS', 48, y + 6);
  doc.moveTo(40, y + 20).lineTo(555, y + 20).stroke('#cbd5e1');

  doc.fontSize(8.5).font('Helvetica-Bold').fillColor('#1e293b');
  doc.text(`Email:`, 48, y + 26); doc.font('Helvetica').text(`${p.email || 'N/A'}`, 100, y + 26);
  doc.font('Helvetica-Bold').text(`Phone:`, 300, y + 26); doc.font('Helvetica').text(`${p.phone || 'N/A'}`, 350, y + 26);
  doc.font('Helvetica-Bold').text(`Address:`, 48, y + 40); doc.font('Helvetica').text(`${p.address || 'N/A'}`, 100, y + 40);

  y += 70;

  // Section 4: Academic Qualifications Table
  doc.rect(40, y, 515, 65).stroke('#1e293b');
  doc.fontSize(10).font('Helvetica-Bold').fillColor('#0f172a').text('SECTION 4: ACADEMIC QUALIFICATIONS', 48, y + 6);
  doc.moveTo(40, y + 20).lineTo(555, y + 20).stroke('#1e293b');

  // Table Header
  doc.fontSize(8).font('Helvetica-Bold').fillColor('#0f172a');
  doc.text('Level', 48, y + 25);
  doc.text('Institute / Board Name', 160, y + 25);
  doc.text('Passing Year', 340, y + 25);
  doc.text('Percentage', 450, y + 25);

  doc.moveTo(40, y + 36).lineTo(555, y + 36).stroke('#cbd5e1');

  doc.fontSize(8.5).font('Helvetica').fillColor('#334155');
  doc.text(`${a.previousQualification || 'Matric / Intermediate'}`, 48, y + 44);
  doc.text(`${a.instituteName || 'N/A'}`, 160, y + 44);
  doc.text(`${a.passingYear || 'N/A'}`, 340, y + 44);
  doc.text(`${a.percentage || 0}%`, 450, y + 44);

  y += 75;

  // Section 5: Fee Record
  doc.rect(40, y, 515, 45).fillAndStroke('#f8fafc', '#1e293b');
  doc.fontSize(10).font('Helvetica-Bold').fillColor('#0f172a').text('SECTION 5: ADMISSION FEE & CHALLAN RECORD', 48, y + 6);
  doc.fontSize(8.5).font('Helvetica').fillColor('#334155').text(`Challan No: ${application.challanNumber || 'CHAL-2026-0001'}    |    Payment Status: ${(application.challanStatus || 'Pending').toUpperCase()}    |    Total Fee: Rs. ${((course?.fee || 0) + 500).toLocaleString()}`, 48, y + 22);

  y += 55;

  // Section 6: Declaration & Signatures
  doc.rect(40, y, 515, 120).stroke('#1e293b');
  doc.fontSize(9.5).font('Helvetica-Bold').fillColor('#0f172a').text('SECTION 6: APPLICANT DECLARATION & UNDERTAKING', 48, y + 6);
  doc.moveTo(40, y + 20).lineTo(555, y + 20).stroke('#cbd5e1');

  doc.fontSize(7.5).font('Helvetica').fillColor('#334155').text(
    'I hereby solemnly declare that all information supplied by me in this application form is true, accurate, and complete to the best of my knowledge and belief. I understand that any false statement or willful omission may lead to immediate cancellation of my admission and appropriate disciplinary action. I agree to abide by all rules and regulations of the institution.',
    48, y + 26, { width: 498, align: 'justify' }
  );

  // Signatures
  doc.moveTo(70, y + 95).lineTo(230, y + 95).stroke('#1e293b');
  doc.fontSize(8).font('Helvetica-Bold').fillColor('#0f172a').text('Applicant Signature', 70, y + 98, { width: 160, align: 'center' });

  doc.moveTo(350, y + 95).lineTo(510, y + 95).stroke('#1e293b');
  doc.fontSize(8).font('Helvetica-Bold').fillColor('#0f172a').text('Parent / Guardian Signature', 350, y + 98, { width: 160, align: 'center' });

  doc.end();
};

module.exports = { generateApplicationPDF };
