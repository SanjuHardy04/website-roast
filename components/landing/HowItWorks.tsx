export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-surface/50 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold mb-4">How it works</h2>
          <p className="text-zinc-400">Stop guessing why visitors aren't converting.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-background rounded-xl p-8 border border-border relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800" />
            <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xl mb-6">
              🔗
            </div>
            <h3 className="text-xl font-bold mb-2">1. Paste your URL</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Drop in your landing page URL or paste your copy directly. We extract all the visible text that your visitors actually read.
            </p>
          </div>

          <div className="bg-background rounded-xl p-8 border border-border relative overflow-hidden glow-effect">
            <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
            <div className="w-12 h-12 rounded-full bg-red-950 border border-red-900 flex items-center justify-center text-xl font-bold text-accent mb-6">
              $
            </div>
            <h3 className="text-xl font-bold mb-2">2. Pay once ($5)</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              No subscriptions, no forced accounts. Just a one-time secure payment. Indian users automatically see location-based pricing.
            </p>
          </div>

          <div className="bg-background rounded-xl p-8 border border-border relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-green-500" />
            <div className="w-12 h-12 rounded-full bg-green-950 border border-green-900 flex items-center justify-center text-xl mb-6">
              📊
            </div>
            <h3 className="text-xl font-bold mb-2">3. Get your audit</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              In 60 seconds, get a brutal, 10-point diagnostic report. See your exact conversion bottlenecks and how to fix them today.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
