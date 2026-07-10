'use client';

import { Suspense, useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { InputPanel } from '@/components/roast/InputPanel';
import { PaymentButton } from '@/components/roast/PaymentButton';
import { ScanningScreen } from '@/components/roast/ScanningScreen';
import { toast } from '@/components/ui/Toast';

function RoastPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParam = searchParams?.get('url') || '';
  const pageLoadTime = useRef(Date.now());

  const [phase, setPhase] = useState<'input' | 'payment' | 'analysis'>('input');
  const [inputData, setInputData] = useState({ url: urlParam, text: '' });
  const [streamText, setStreamText] = useState('');

  useEffect(() => {
    if (urlParam) {
      setInputData({ url: urlParam, text: '' });
    }
  }, [urlParam]);

  const handleProceedToPayment = (data: { url: string; text: string; honeypot?: string; email?: string }) => {
    setInputData({ url: data.url, text: data.text });
    handleStartAnalysis(data);
  };

  const handleStartAnalysis = async (data: { url: string; text: string; honeypot?: string; email?: string }) => {
    setPhase('analysis');
    
    try {
      const res = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          is_free: true,
          page_url: data.url,
          page_text: data.text,
          honeypot: data.honeypot || '',
          page_load_time: pageLoadTime.current,
          email: data.email,
        })
      });

      if (!res.ok) {
        const error = await res.json();
        const titleMap: Record<string, string> = {
          'DAILY_LIMIT': 'Daily Limit Reached',
          'FREE_LIMIT': 'Free Audit Used',
          'AI_BUSY': 'High Demand',
          'TOKEN_EXPIRED': 'Token Expired',
          'INVALID_TOKEN': 'Invalid Token',
          'REPORTS_USED': 'Reports Used',
          'SERVICE_BUSY': 'Service Busy',
          'CONTENT_SHORT': 'Need More Content',
          'NO_INPUT': 'Input Required',
        };
        const title = titleMap[error.code] || 'Something Went Wrong';
        
        if (error.code === 'FREE_LIMIT') {
          setPhase('payment');
          return;
        }
        
        toast({
          title,
          message: error.error,
          type: 'error',
          variant: error.code === 'DAILY_LIMIT' ? 'banner' : 'default',
          duration: error.code === 'DAILY_LIMIT' ? 15000 : 3000,
        });
        setPhase('input');
        return;
      }

      const result = await res.json();
      
      if (result.report_id) {
        router.push(`/report/${result.report_id}`);
      } else {
        throw new Error("No report generated");
      }

    } catch (err: any) {
      toast({ title: 'Something Went Wrong', message: 'Please try again or contact support.', type: 'error' });
      setPhase('input');
    }
  };

  const handlePaymentSuccess = (token: string) => {
    // Continue with paid analysis
    setPhase('analysis');
    const doPaidRoast = async () => {
      try {
        const res = await fetch('/api/roast', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            is_free: false,
            analysis_token: token,
            page_url: inputData.url,
            page_text: inputData.text,
            honeypot: '',
            page_load_time: pageLoadTime.current,
            email: '',
          })
        });

        if (!res.ok) {
          const error = await res.json();
          toast({ title: 'Error', message: error.error, type: 'error' });
          setPhase('payment');
          return;
        }

        const result = await res.json();
        if (result.report_id) {
          router.push(`/report/${result.report_id}`);
        }
      } catch {
        toast({ title: 'Something Went Wrong', message: 'Please try again.', type: 'error' });
        setPhase('payment');
      }
    };
    doPaidRoast();
  };

  return (
    <>
      {phase === 'input' && (
        <InputPanel initialUrl={inputData.url} onProceed={handleProceedToPayment} />
      )}
      
      {phase === 'payment' && (
        <PaymentButton inputData={inputData} onPaymentSuccess={handlePaymentSuccess} />
      )}
      
      {phase === 'analysis' && (
        <ScanningScreen streamText={streamText} />
      )}
    </>
  );
}

export default function RoastPage() {
  return (
    <div className="container mx-auto px-4 py-16 min-h-[80vh] flex flex-col items-center justify-center">
      <Suspense fallback={<div>Loading...</div>}>
        <RoastPageContent />
      </Suspense>
    </div>
  );
}
