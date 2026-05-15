import { pdf } from '@react-pdf/renderer';
import { RoastReport } from '@/types/roast';
import { RoastReportPDF } from '@/components/roast/RoastReportPDF';
import React from 'react';

export async function generatePDF(reportId: string, report: RoastReport, url?: string) {
  try {
    const element = React.createElement(RoastReportPDF, { report, url });
    const blob = await (pdf as any)(element).toBlob();

    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `RoastMyPage-Audit-${reportId.slice(0, 8)}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(downloadUrl);

    return true;
  } catch (error) {
    console.error('PDF generation failed:', error);
    return false;
  }
}
