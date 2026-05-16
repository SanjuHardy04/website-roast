import { Document, Page, View, Text, Svg, Circle, Defs, LinearGradient, Stop } from '@react-pdf/renderer';
import { RoastReport, DimensionScore, QuickWin } from '@/types/roast';

const ICON_MAP: Record<string, string> = {
  search: '🔍',
  diamond: '💎',
  target: '🎯',
  shield: '🛡️',
  star: '⭐',
  lock: '🔒',
  book: '📖',
  clock: '⏰',
  rocket: '🚀',
  mobile: '📱',
};

// Color palette
const colors = {
  bg: '#0A0A0B',
  cardBg: 'rgba(255,255,255,0.03)',
  border: 'rgba(255,255,255,0.1)',
  text: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.7)',
  textMuted: '#71717A',
  emerald: '#10B981',
  amber: '#F59E0B',
  red: '#EF4444',
};

const getScoreColor = (score: number): string => {
  if (score >= 7) return colors.emerald;
  if (score >= 5) return colors.amber;
  return colors.red;
};

const getScoreLabel = (score: number): string => {
  if (score >= 7) return 'Good';
  if (score >= 5) return 'Needs Work';
  return 'Critical';
};

// Score Ring — compact
const ScoreRing = ({ score }: { score: number }) => {
  const color = getScoreColor(score);
  const circumference = 2 * Math.PI * 42;
  const progress = (score / 10) * circumference;
  const label = getScoreLabel(score);

  return (
    <View style={{ width: 120, height: 120, position: 'relative', alignSelf: 'center' }}>
      <Svg width="120" height="120" viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={color} stopOpacity="1" />
            <Stop offset="100%" stopColor={color} stopOpacity="0.6" />
          </LinearGradient>
        </Defs>
        <Circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
        <Circle cx="50" cy="50" r="42" fill="none" stroke="url(#scoreGrad)" strokeWidth="5" strokeDasharray={`${progress} ${circumference}`} transform="rotate(-90 50 50)" />
        <Circle cx="50" cy="50" r="46" fill="none" stroke={`${color}20`} strokeWidth="2" />
      </Svg>
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color, fontFamily: 'Helvetica-Bold' }}>{score.toFixed(1)}</Text>
        <Text style={{ fontSize: 6, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 2, marginTop: 2 }}>Score</Text>
        <View style={{ marginTop: 3, backgroundColor: color, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 }}>
          <Text style={{ fontSize: 6, fontWeight: 'bold', color: '#000', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</Text>
        </View>
      </View>
    </View>
  );
};

// Progress Bar
const ProgressBar = ({ score }: { score: number }) => {
  const color = getScoreColor(score);
  return (
    <View style={{ width: '100%', height: 5, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' }}>
      <View style={{ width: `${(score / 10) * 100}%`, height: '100%', backgroundColor: color, borderRadius: 3 }} />
    </View>
  );
};

// Dimension Card — 2-column grid layout, compact
const DimensionCard = ({ dim }: { dim: DimensionScore }) => {
  const color = getScoreColor(dim.score);

  return (
    <View style={{
      width: '48%',
      padding: 8,
      borderRadius: 6,
      backgroundColor: 'rgba(0,0,0,0.3)',
      borderWidth: 1,
      borderColor: `${color}30`,
      marginBottom: 6,
    }}>
      {/* Header row */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          <View style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: `${color}15`, borderWidth: 1, borderColor: `${color}20`, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 9 }}>{ICON_MAP[dim.icon] || dim.icon}</Text>
          </View>
          <Text style={{ fontSize: 8, fontWeight: 'bold', color: colors.text }}>{dim.name}</Text>
        </View>
        <Text style={{ fontSize: 11, fontWeight: 'bold', color, fontFamily: 'Helvetica-Bold' }}>{dim.score}/10</Text>
      </View>

      {/* Progress */}
      <View style={{ marginBottom: 4 }}>
        <ProgressBar score={dim.score} />
      </View>

      {/* Reason */}
      <Text style={{ fontSize: 7, color: colors.textSecondary, lineHeight: 1.2, marginBottom: dim.rewrite ? 4 : 0 }}>
        {dim.reason}
      </Text>

      {/* Suggested fix */}
      {dim.rewrite && (
        <View style={{ padding: 5, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, marginBottom: 2 }}>
            <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: colors.emerald }} />
            <Text style={{ fontSize: 5, fontWeight: 'bold', color: colors.emerald, textTransform: 'uppercase', letterSpacing: 1 }}>Fix</Text>
          </View>
          <Text style={{ fontSize: 7, color: 'rgba(255,255,255,0.9)' }}>{dim.rewrite}</Text>
        </View>
      )}
    </View>
  );
};

// Quick Win Item — compact
const QuickWinItem = ({ win }: { win: QuickWin }) => {
  const impactColors = {
    high: { bg: 'rgba(239,68,68,0.1)', text: colors.red, border: 'rgba(239,68,68,0.2)' },
    medium: { bg: 'rgba(245,158,11,0.1)', text: colors.amber, border: 'rgba(245,158,11,0.2)' },
    low: { bg: 'rgba(113,113,122,0.5)', text: colors.textMuted, border: 'rgba(113,113,122,0.5)' },
  };
  const s = impactColors[win.impact];

  return (
    <View style={{ padding: 6, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginBottom: 4 }}>
      <View style={{ flexDirection: 'row', gap: 6, alignItems: 'flex-start' }}>
        <View style={{ width: 15, height: 15, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(16,185,129,0.2)', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 7, fontWeight: 'bold', color: colors.emerald }}>{win.rank}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 8, color: 'rgba(255,255,255,0.9)', marginBottom: 2, lineHeight: 1.2 }}>{win.fix}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <Text style={{ fontSize: 5, color: colors.textMuted }}>Impact:</Text>
            <View style={{ backgroundColor: s.bg, paddingHorizontal: 4, paddingVertical: 1, borderRadius: 2, borderWidth: 1, borderColor: s.border }}>
              <Text style={{ fontSize: 5, fontWeight: 'bold', color: s.text, textTransform: 'uppercase' }}>{win.impact}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

// Card wrapper with consistent styling
const Card = ({ children, borderColor, style }: { children: React.ReactNode; borderColor?: string; style?: object }) => (
  <View style={{
    padding: 14,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: borderColor || colors.border,
    marginBottom: 10,
    ...style,
  }}>
    {children}
  </View>
);

// Section title — compact
const SectionTitle = ({ icon, title, color }: { icon: string; title: string; color: string }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
    <View style={{ width: 24, height: 24, borderRadius: 5, backgroundColor: `${color}15`, borderWidth: 1, borderColor: `${color}30`, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 12 }}>{icon}</Text>
    </View>
    <Text style={{ fontSize: 11, fontWeight: 'bold', color: colors.text, fontFamily: 'Helvetica-Bold' }}>{title}</Text>
  </View>
);

// Main PDF
export const RoastReportPDF = ({ report, url }: { report: RoastReport; url?: string }) => (
  <Document>
    {/* Page 1: Header + Score + Biggest Killer */}
    <Page size="A4" style={{ backgroundColor: colors.bg, padding: 20, fontFamily: 'Helvetica' }}>

      {/* Header */}
      <Card>
        <Text style={{ fontSize: 22, fontWeight: 'bold', color: colors.text, textAlign: 'center', marginBottom: 6, fontFamily: 'Helvetica-Bold' }}>
          Diagnostic Report
        </Text>
        {url && (
          <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 3, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, borderWidth: 1, borderColor: colors.border }}>
            <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: colors.emerald }} />
            <Text style={{ fontSize: 7, color: colors.textMuted, fontFamily: 'Courier' }}>{url}</Text>
          </View>
        )}
      </Card>

      {/* Score Section */}
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {/* Left: Score Ring */}
          <View style={{ width: '40%', alignItems: 'center', borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.08)', paddingRight: 16 }}>
            <ScoreRing score={report.overall_score} />
          </View>
          {/* Right: Summary */}
          <View style={{ width: '60%', paddingLeft: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 6 }}>
              <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: colors.emerald }} />
              <Text style={{ fontSize: 8, fontWeight: 'bold', color: colors.emerald, textTransform: 'uppercase', letterSpacing: 2 }}>Bottom Line</Text>
            </View>
            <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.9)', lineHeight: 1.6 }}>{report.overall_summary}</Text>
          </View>
        </View>
      </Card>

      {/* Biggest Killer */}
      <Card borderColor="rgba(239,68,68,0.2)">
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
          <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: 'rgba(239,68,68,0.15)', borderWidth: 1, borderColor: 'rgba(239,68,68,0.3)', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 18 }}>🚨</Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 }}>
              <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: colors.red }} />
              <Text style={{ fontSize: 8, fontWeight: 'bold', color: colors.red, textTransform: 'uppercase', letterSpacing: 2 }}>Critical Bottleneck</Text>
            </View>
            <Text style={{ fontSize: 11, color: colors.text, lineHeight: 1.5 }}>{report.biggest_killer}</Text>
          </View>
        </View>
      </Card>

      {/* Dimensions — first 5 in 2-column grid */}
      <View style={{ marginBottom: 4 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.text, textAlign: 'center', marginBottom: 3, fontFamily: 'Helvetica-Bold' }}>The 10 Dimensions</Text>
        <View style={{ height: 1, backgroundColor: 'rgba(16,185,129,0.3)', marginBottom: 6, marginHorizontal: 60 }} />
        <Text style={{ fontSize: 8, color: colors.textMuted, textAlign: 'center', marginBottom: 12 }}>Each dimension scored 1-10 based on conversion potential</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {report.dimensions.slice(0, 5).map((dim) => (
            <DimensionCard key={dim.id} dim={dim} />
          ))}
        </View>
      </View>
    </Page>

    {/* Page 2: Remaining dimensions + Quick Wins */}
    <Page size="A4" style={{ backgroundColor: colors.bg, padding: 20, fontFamily: 'Helvetica' }}>

      {/* Dimensions — last 5 in 2-column grid */}
      <View style={{ marginBottom: 4 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {report.dimensions.slice(5).map((dim) => (
            <DimensionCard key={dim.id} dim={dim} />
          ))}
        </View>
      </View>

      {/* Quick Wins */}
      {report.quick_wins && report.quick_wins.length > 0 && (
        <Card>
          <SectionTitle icon="⚡" title="3 Quick Wins" color={colors.amber} />
          <Text style={{ fontSize: 8, color: colors.textMuted, marginBottom: 10, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.08)' }}>
            Make these changes today before you run any more traffic.
          </Text>
          {report.quick_wins.sort((a, b) => a.rank - b.rank).map((win, i) => (
            <QuickWinItem key={i} win={win} />
          ))}
        </Card>
      )}

      {/* Footer */}
      <View style={{ marginTop: 'auto', alignItems: 'center', paddingTop: 16 }}>
        <Text style={{ fontSize: 6, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4, textAlign: 'center' }}>
          AI-generated analysis — results may vary. Verify before implementing.
        </Text>
        <Text style={{ fontSize: 7, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1 }}>Generated by RoastMyPage</Text>
      </View>
    </Page>
  </Document>
);
