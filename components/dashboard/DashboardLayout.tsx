'use client';

interface DashboardLayoutProps {
  statsBar: React.ReactNode;
  funnelPanel: React.ReactNode;
  revenuePanel: React.ReactNode;
  roastVolumePanel: React.ReactNode;
  dimensionInsights: React.ReactNode;
  userPanel: React.ReactNode;
  aiHealthPanel: React.ReactNode;
  activityFeed: React.ReactNode;
  children?: React.ReactNode;
}

export function DashboardLayout({
  statsBar,
  funnelPanel,
  revenuePanel,
  roastVolumePanel,
  dimensionInsights,
  userPanel,
  aiHealthPanel,
  activityFeed,
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
            <p className="mt-1 text-sm text-zinc-400">Live metrics from your roast empire</p>
          </div>
        </div>

        <div className="space-y-6">
          {statsBar}

          <div className="grid gap-6 lg:grid-cols-2">
            {revenuePanel}
            {roastVolumePanel}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {funnelPanel}
            {dimensionInsights}
            {userPanel}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {aiHealthPanel}
            {activityFeed}
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
