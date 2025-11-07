import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function downloadResume() {
  // Check if resume content exists
  const resumeElement = document.getElementById('resume-content');
  
  if (!resumeElement) {
    console.error('Resume content not found');
    return;
  }

  try {
    // Show loading state (optional)
    const originalDisplay = resumeElement.style.display;
    resumeElement.style.display = 'block';

    // Capture the resume content as canvas
    const canvas = await html2canvas(resumeElement, {
      scale: 2, // Higher quality
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    // Restore original display
    resumeElement.style.display = originalDisplay;

    // Convert canvas to PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    
    // Download the PDF
    pdf.save('Mathusiya_Yoharajah_Resume.pdf');
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Failed to download resume. Please try again.');
  }
}
