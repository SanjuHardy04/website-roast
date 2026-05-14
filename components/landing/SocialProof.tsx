export function SocialProof() {
  return (
    <section className="py-24 border-y border-border bg-surface/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold mb-4">Hard pills to swallow</h2>
          <p className="text-zinc-400">But necessary for growth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {[
            {
              quote: "The roast hurt my feelings, but my signups increased by 40% two days after I applied the suggested fixes to my hero section.",
              name: "Alex M.",
              role: "SaaS Founder"
            },
            {
              quote: "I was wondering why no one was buying my course. The audit pointed out that I literally had zero trust signals. So obvious in hindsight.",
              name: "Sarah K.",
              role: "Creator"
            },
            {
              quote: "Best $5 I've spent on my agency. Treated it like a checklist, fixed 6 major issues within an hour.",
              name: "David R.",
              role: "Agency Owner"
            }
          ].map((testimonial, i) => (
            <div key={i} className="bg-background border border-border p-6 rounded-xl flex flex-col justify-between">
              <p className="text-sm text-zinc-300 leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
              <div className="flex items-center gap-3 border-t border-zinc-800 pt-4">
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold">{testimonial.name[0]}</div>
                <div>
                  <p className="text-sm font-bold text-white">{testimonial.name}</p>
                  <p className="text-xs text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-xl mx-auto bg-background rounded-xl border border-border p-8 text-center text-sm">
          <h4 className="font-bold mb-6">Score Distribution (Last 1,000 Roasts)</h4>
          <div className="flex items-end justify-center gap-2 h-32 mb-4">
            <div className="w-12 bg-red-500/20 rounded-t-sm border-t border-red-500" style={{ height: '15%' }}></div>
            <div className="w-12 bg-red-500/50 rounded-t-sm border-t border-red-500" style={{ height: '40%' }}></div>
            <div className="w-12 bg-red-500/80 rounded-t-sm border-t border-red-500 relative" style={{ height: '70%' }}>
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-mono text-zinc-400">4-5</span>
            </div>
            <div className="w-12 bg-amber-500/80 rounded-t-sm border-t border-amber-500 relative" style={{ height: '100%' }}>
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-mono font-bold text-white">6-7</span>
            </div>
            <div className="w-12 bg-green-500/60 rounded-t-sm border-t border-green-500 relative" style={{ height: '60%' }}>
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-mono text-zinc-400">8-9</span>
            </div>
            <div className="w-12 bg-green-500/20 rounded-t-sm border-t border-green-500 relative" style={{ height: '10%' }}>
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-mono text-zinc-400">10</span>
            </div>
          </div>
          <p className="text-zinc-500">Most pages score between 4 and 7. Perfection is rare.</p>
        </div>
      </div>
    </section>
  );
}
