'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Download, Copy, Mail, ExternalLink, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { toast } from '@/components/ui/Toast';
import { generatePDF } from '@/lib/pdf-generator';
import { RoastReport } from '@/types/roast';
import { LoadingDots } from '@/components/ui/LoadingDots';

export function ReportActions({ reportId, report, url }: { reportId: string, report: RoastReport, url?: string }) {
  const router = useRouter();
  const [emailModal, setEmailModal] = useState(false);
  const [email, setEmail] = useState('');
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);

  const handleDownloadPdf = async () => {
    setLoadingPdf(true);
    toast({ title: 'Generating PDF...', type: 'info' });
    const success = await generatePDF(reportId, report, url);
    setLoadingPdf(false);
    if (!success) {
      toast({ title: 'Failed to generate PDF', message: 'You can still use Copy text.', type: 'error' });
    }
  };

  const handleCopyText = async () => {
    let text = `🔥 RoastMyPage Audit Result 🔥\nOverall Score: ${report.overall_score}/10\n\n`;
    text += `Summary: ${report.overall_summary}\nBiggest Killer: ${report.biggest_killer}\n\n`;
    
    report.dimensions.forEach(d => {
      text += `[${d.score}/10] ${d.name}: ${d.reason}\n`;
      if (d.rewrite) text += `   💡 Fix: ${d.rewrite}\n`;
    });

    try {
      await navigator.clipboard.writeText(text);
      toast({ title: 'Copied to clipboard', type: 'success' });
    } catch (e) {
      toast({ title: 'Failed to copy', type: 'error' });
    }
  };

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoadingEmail(true);
    try {
      const res = await fetch('/api/send-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report_id: reportId, email })
      });

      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(body.error || 'Failed to send');
      }

      toast({ title: 'Email sent!', type: 'success' });
      setEmailModal(false);
      setEmail('');
    } catch (err: any) {
      toast({ title: 'Failed to send email', message: err.message, type: 'error' });
    } finally {
      setLoadingEmail(false);
    }
  };

  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/report/${reportId}` : '';

  return (
    <>
      <div className="fixed bottom-0 left-0 w-full bg-[#0A0A0A]/90 backdrop-blur-md border-t border-[rgba(255,255,255,0.15)] z-40 p-4">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-3 max-w-4xl">
          <Button variant="outline" size="sm" onClick={handleDownloadPdf} disabled={loadingPdf} className="flex-1 md:flex-none uppercase tracking-widest text-[10px]">
            {loadingPdf ? <LoadingDots /> : <><Download className="w-4 h-4 mr-2" /> PDF</>}
          </Button>
          
          <Button variant="outline" size="sm" onClick={handleCopyText} className="flex-1 md:flex-none uppercase tracking-widest text-[10px]">
            <Copy className="w-4 h-4 mr-2" /> Copy
          </Button>
          
          <Button variant="outline" size="sm" onClick={() => setEmailModal(true)} className="flex-1 md:flex-none uppercase tracking-widest text-[10px]">
            <Mail className="w-4 h-4 mr-2" /> Email
          </Button>

          <Button variant="outline" size="sm" onClick={() => {
            navigator.clipboard.writeText(shareUrl);
            toast({ title: 'Link copied!' });
          }} className="flex-1 md:flex-none hidden sm:inline-flex uppercase tracking-widest text-[10px]">
            <ExternalLink className="w-4 h-4 mr-2" /> Share Link
          </Button>

          <Button variant="danger" size="sm" onClick={() => router.push('/')} className="w-full sm:w-auto mt-2 sm:mt-0 font-bold uppercase tracking-widest text-[10px]">
            <RefreshCcw className="w-4 h-4 mr-2" /> Roast Another
          </Button>
        </div>
      </div>

      <Modal isOpen={emailModal} onClose={() => setEmailModal(false)} title="Email Report">
        <form onSubmit={handleSendEmail} className="space-y-4 pt-2">
          <p className="text-xs uppercase tracking-widest text-zinc-400">Send a copy of this report to your inbox or team.</p>
          <Input 
            type="email" 
            placeholder="you@company.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded-none bg-transparent border border-[rgba(255,255,255,0.15)] focus-visible:border-white w-full tracking-widest text-[10px] uppercase placeholder:opacity-30"
          />
          <Button type="submit" disabled={loadingEmail || !email} className="w-full bg-white text-black hover:bg-zinc-200 rounded-none uppercase tracking-widest text-[10px]">
            {loadingEmail ? <LoadingDots /> : 'Deploy Report'}
          </Button>
        </form>
      </Modal>
    </>
  );
}
