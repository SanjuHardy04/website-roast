import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { RoastReport } from '@/types/roast';

export async function generatePDF(reportId: string, reportElementId: string) {
  try {
    const element = document.getElementById(reportElementId);
    if (!element) {
      throw new Error('Report element not found');
    }

    // Wait a brief moment to ensure fonts/images are loaded
    await new Promise(resolve => setTimeout(resolve, 500));

    // Create a temporary clone for PDF rendering to avoid modifying the actual DOM
    const clone = element.cloneNode(true) as HTMLElement;
    clone.style.width = '800px'; // fixed width for PDF
    clone.style.background = '#0A0A0B'; // pure dark background
    document.body.appendChild(clone);

    const canvas = await html2canvas(clone, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#0A0A0B',
      windowWidth: 800
    });

    document.body.removeChild(clone);

    const format = 'a4';
    const orientation = 'portrait';
    const pdfBytes = new jsPDF(orientation, 'mm', format);
    
    const pdfWidth = pdfBytes.internal.pageSize.getWidth();
    const pdfHeight = pdfBytes.internal.pageSize.getHeight();
    
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    
    // Calculate aspect ratio
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    
    // Calculate centered dimensions
    const finalWidth = imgWidth * ratio;
    const finalHeight = imgHeight * ratio;

    const imgData = canvas.toDataURL('image/png');
    pdfBytes.addImage(imgData, 'PNG', 0, 0, finalWidth, finalHeight);

    pdfBytes.save(`RoastMyPage-Audit-${reportId.slice(0, 8)}.pdf`);
    return true;
  } catch (error) {
    console.error('PDF generation failed:', error);
    return false;
  }
}
