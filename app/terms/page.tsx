export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl">
      <h1 className="text-4xl font-display font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-invert prose-zinc max-w-none space-y-6 text-zinc-300">
        <p>Last updated: {new Date().toISOString().split('T')[0]}</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Acceptance of Terms</h2>
        <p>By using RoastMyPage, you agree to these Terms. RoastMyPage provides an automated AI analysis service for website copy and structure.</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. The Service</h2>
        <p>RoastMyPage is provided "as is". We use third-party AI to generate audits. While we strive for high-quality insights, we do not guarantee an increase in your conversion rate, sales, or business outcomes as a result of implementing our suggestions.</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Refunds</h2>
        <p>Because the service incurs irreversible compute costs using third-party APIs upon generation, we do not offer refunds if you disagree with the generated score or analysis. Refunds are only provided if technical errors prevent the report from being generated after payment.</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Acceptable Use</h2>
        <p>You may only submit websites you own or have permission to analyze. You agree not to submit malicious URLs or attempt to bypass rate limits or payment gateways.</p>
      </div>
    </div>
  );
}
