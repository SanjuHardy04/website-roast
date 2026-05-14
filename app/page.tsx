import { Hero } from '@/components/landing/Hero';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { SamplePreview } from '@/components/landing/SamplePreview';
import { SocialProof } from '@/components/landing/SocialProof';
import { FAQ } from '@/components/landing/FAQ';

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <SamplePreview />
      <SocialProof />
      <FAQ />
    </>
  );
}
