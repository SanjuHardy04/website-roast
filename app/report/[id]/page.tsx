import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ReportView } from '@/components/roast/ReportView';
import { ReportActions } from '@/components/roast/ReportActions';
import { supabaseAdmin } from '@/lib/supabase';

async function getReport(id: string) {
  const { data: report, error } = await supabaseAdmin
    .from('reports')
    .select('*')
    .eq('id', id)
    .single();
    
  if (error || !report) return null;
  return report;
}

// Generate minimal metadata
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const report = await getReport(id);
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

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const reportData = await getReport(id);
  
  console.log("Report page loaded. ID:", id);
  console.log("Report data:", reportData ? "Found" : "Not found");
  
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
          reportId={id} 
          report={report} 
          url={reportData.page_url} 
          isSample={reportData.is_sample} 
        />
      </div>
      <ReportActions reportId={id} report={report} url={reportData.page_url} />
    </>
  );
}
