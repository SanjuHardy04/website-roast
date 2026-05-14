import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ReportView } from '@/components/roast/ReportView';
import { ReportActions } from '@/components/roast/ReportActions';

async function getReport(id: string) {
  // If we are server-side, we should hit the DB directly or use absolute URL
  // But we can hit our API route with absolute URL if defined
  try {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || 'http://localhost:3000';
    const res = await fetch(`${appUrl}/api/report/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
  } catch (e) {
    return null;
  }
}

// Generate minimal metadata
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const report = await getReport(params.id);
  if (!report) return { title: 'Report Not Found' };
  
  return {
    title: `Audit Score: ${report.overall_score}/10 | RoastMyPage`,
    description: report.overall_summary,
    openGraph: {
      title: `My page scored ${report.overall_score}/10 on its conversion audit.`,
      description: report.overall_summary,
      images: ['/og-image.png'],
    }
  };
}

export default async function ReportPage({ params }: { params: { id: string } }) {
  const reportData = await getReport(params.id);
  
  if (!reportData) {
    notFound();
  }

  // Parse JSON if needed
  const report = {
    overall_score: reportData.overall_score,
    overall_summary: reportData.overall_summary,
    biggest_killer: reportData.biggest_killer,
    quick_wins: reportData.quick_wins,
    dimensions: reportData.dimensions
  };

  return (
    <>
      <div className="container mx-auto px-4 min-h-screen">
        <ReportView 
          reportId={params.id} 
          report={report} 
          url={reportData.page_url} 
          isSample={reportData.is_sample} 
        />
      </div>
      <ReportActions reportId={params.id} report={report} />
    </>
  );
}
