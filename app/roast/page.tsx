'use client';

import { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { InputPanel } from '@/components/roast/InputPanel';
import { PaymentButton } from '@/components/roast/PaymentButton';
import { ScanningScreen } from '@/components/roast/ScanningScreen';
import { toast } from '@/components/ui/Toast';

function RoastPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParam = searchParams?.get('url') || '';

  const [phase, setPhase] = useState<'input' | 'payment' | 'analysis'>('input');
  const [inputData, setInputData] = useState({ url: urlParam, text: '' });
  const [streamText, setStreamText] = useState('');

  useEffect(() => {
    if (urlParam) {
      setInputData({ url: urlParam, text: '' });
    }
  }, [urlParam]);

  const handleProceedToPayment = (data: { url: string; text: string }) => {
    setInputData(data);
    // Skip payment for testing - go straight to analysis
    handleStartAnalysis(data);
  };

  const handleStartAnalysis = async (data: { url: string; text: string }) => {
    setPhase('analysis');
    
    try {
      const res = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          is_free: true,
          page_url: data.url,
          page_text: data.text
        })
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Analysis failed");
      }

      const result = await res.json();
      
      console.log("API Response:", result);
      
      if (result.report_id) {
        console.log("Redirecting to:", `/report/${result.report_id}`);
        router.push(`/report/${result.report_id}`);
      } else {
        throw new Error("No report generated");
      }

    } catch (err: any) {
      toast({ title: 'Error', message: err.message, type: 'error' });
      setPhase('input');
    }
  };

  return (
    <>
      {phase === 'input' && (
        <InputPanel initialUrl={inputData.url} onProceed={handleProceedToPayment} />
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
