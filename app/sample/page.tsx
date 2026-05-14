import { ReportView } from '@/components/roast/ReportView';

const sampleReport = {
  overall_score: 4.8,
  overall_summary: "Your page highlights technical features but completely failures to explain why a user should care or how it solves their actual problem.",
  biggest_killer: "There is zero reason provided for a user to trust you. No reviews, no logos, no human faces. It feels like a scam.",
  quick_wins: [
    {
      rank: 1,
      fix: "Rewrite the hero 'Next-gen Synergy Platform' into plain English (e.g., 'Automate your accounting in 5 minutes').",
      impact: "high"
    },
    {
      rank: 2,
      fix: "Add at least 2 real testimonials with photos right below the hero.",
      impact: "high"
    },
    {
      rank: 3,
      fix: "Remove the 4 extra form fields on the sign-up modal. Just ask for email.",
      impact: "medium"
    }
  ] as any,
  dimensions: [
    {
      id: "headline_clarity",
      name: "Headline Clarity",
      score: 3,
      icon: "📢",
      reason: "\"Unleash operational synergy\" means nothing to a tired founder.",
      rewrite: "Save 10 hours a week on bookkeeping."
    },
    {
      id: "value_proposition",
      name: "Value Proposition",
      score: 4,
      icon: "💎",
      reason: "You list API features without translating them to time or money saved.",
      rewrite: "Your accounting, entirely on autopilot. We connect your bank and categorize everything automatically so you don't have to."
    },
    {
      id: "cta_strength",
      name: "CTA Strength",
      score: 8,
      icon: "🎯",
      reason: "The button is highly visible and the 'Start Free Trial' text is clear.",
      rewrite: null
    },
    {
      id: "trust_signals",
      name: "Trust Signals",
      score: 1,
      icon: "🛡️",
      reason: "There is no background on who built this, no physical address, and no security badges for a financial product.",
      rewrite: "Add a 'Bank-level 256-bit encryption' badge near the CTA."
    },
    {
      id: "social_proof",
      name: "Social Proof",
      score: 2,
      icon: "⭐",
      reason: "You claim 'thousands of users' but don't show a single name or logo.",
      rewrite: "Embed 3 real tweets or quotes from your earliest users."
    },
    {
      id: "objections",
      name: "Objections Handled",
      score: 4,
      icon: "🔒",
      reason: "You don't address the primary fear: 'What if data imports fail?'",
      rewrite: "Add a FAQ: 'What if my data is messy? We have a 1-click revert feature.'"
    },
    {
      id: "readability",
      name: "Readability",
      score: 6,
      icon: "📖",
      reason: "Font sizes are okay, but paragraphs are dense walls of text.",
      rewrite: "Break your 'Features' paragraph into a bulleted list of 3 benefits."
    },
    {
      id: "urgency",
      name: "Urgency / FOMO",
      score: 3,
      icon: "⏰",
      reason: "There is absolutely no reason a user wouldn't just bookmark and leave.",
      rewrite: "Add 'Free for the first 100 users, 80 spots left' if true."
    },
    {
      id: "friction",
      name: "Next-Step Friction",
      score: 5,
      icon: "🚀",
      reason: "The hero CTA jumps to a 6-field form.",
      rewrite: "Change the initial CTA to just capture an email address."
    },
    {
      id: "mobile_speed",
      name: "Mobile & Speed",
      score: 9,
      icon: "📱",
      reason: "The layout gracefully collapses to a single column and is very fast.",
      rewrite: null
    }
  ]
};

export default function SamplePage() {
  return (
    <div className="container mx-auto px-4 min-h-screen pt-12">
      <div className="flex justify-center mb-12">
        <a href="/roast" className="px-6 py-3 bg-accent text-white font-bold rounded-lg hover:bg-red-600 shadow-[0_0_20px_rgba(255,77,77,0.4)]">
          Roast MY page instead
        </a>
      </div>
      <ReportView reportId="sample-id" report={sampleReport} url="https://example.com" isSample={true} />
    </div>
  );
}
