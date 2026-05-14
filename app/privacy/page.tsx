export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl">
      <h1 className="text-4xl font-display font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-invert prose-zinc max-w-none space-y-6 text-zinc-300">
        <p>Last updated: {new Date().toISOString().split('T')[0]}</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
        <p>We collect the URL or text content you submit for analysis, payment transaction references (no credit card numbers are stored on our servers), your IP address (for rate limiting), and your email address (only if you request an emailed report).</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
        <p>The content you submit is processed by AI APIs (such as Anthropic) exclusively to generate your conversion audit. We save the generated report so you can access it via a shareable link.</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Data Sharing</h2>
        <p>We do not sell your personal data. We share data only with service providers required to operate the service: payment processors (Razorpay/Stripe), AI providers (Anthropic), database hosting (Supabase), and email services (Resend). These providers are bound by their respective privacy policies.</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Your Rights</h2>
        <p>You can request deletion of any report generated for your website by contacting us at hello@roastmypage.com with proof of website ownership.</p>
      </div>
    </div>
  );
}
