import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ReportView } from '@/components/roast/ReportView';
import { ReportActions } from '@/components/roast/ReportActions';
import { supabaseAdmin } from '@/lib/supabase';
import { tellAethos } from '@/lib/aethos-connect';

async function getReport(id: string) {
  const { data: report, error } = await supabaseAdmin
    .from('reports')
    .select('overall_score, overall_summary, biggest_killer, quick_wins, dimensions, page_url, is_sample, created_at')
    .eq('id', id)
    .single();
    
  if (error || !report) return null;
  return report;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const report = await getReport(id);
  if (!report) {
    return {
      title: 'Report Not Found | RoastMyPage',
      description: 'This audit report does not exist or has been removed.',
      robots: { index: false },
    };
  }

  const score = report.overall_score ?? 0;
  const summary = (report.overall_summary || '').substring(0, 160);
  const ogImageUrl = `/api/og?id=${id}`;

  return {
    title: `Score: ${score}/10 — ${summary.substring(0, 50)}... | RoastMyPage`,
    description: summary,
    openGraph: {
      title: `My page scored ${score}/10 on its conversion audit`,
      description: summary,
      type: 'article',
      publishedTime: report.created_at,
      images: [{ url: ogImageUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `My page scored ${score}/10`,
      description: summary,
      images: [ogImageUrl],
    },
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

  // Fire-and-forget: send report viewed event to AethOS
  tellAethos('report.viewed', {
    reportId: id,
    url: reportData.page_url,
    score: reportData.overall_score,
  }).catch(() => {});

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
