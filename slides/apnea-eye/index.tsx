import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  Step,
  Steps,
  useSlidePageNumber,
} from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';
import real from './assets/real.json';
import bedside from './assets/bedside.jpg';
import psgPatient from './assets/psg-patient.jpg';
import psgKit from './assets/psg-kit.jpg';
import airOpen from './assets/airway-open.gif';
import airBlocked from './assets/airway-blocked.gif';
import labSetup from './assets/lab-setup.jpg';
import inhaleExhale from './assets/inhale-exhale.jpg';
import eventOA from './assets/event-oa.png';
import eventHyp from './assets/event-hyp.png';
import multiWindow from './assets/multi-window.png';
import heroD from './assets/hero-d.png';
import archFull from './assets/arch-full.png';
import archA from './assets/arch-a.png';
import archB from './assets/arch-b.png';
import archC1 from './assets/arch-c1.png';
import cmA from './assets/cm-a.png';
import cmB from './assets/cm-b.png';
import cmC from './assets/cm-c.png';
import ahiAgreement from './assets/ahi-agreement.png';
import tstFig from './assets/tst.png';
import envTemp from './assets/env-temp.png';
import realFrame from './assets/real-frame.png';
import volFrame from './assets/vol-frame.png';
import volNose from './assets/vol-nose.png';
import gNight from './assets/g-night.gif';
import gChest from './assets/g-chest.gif';
import gBand from './assets/g-breathband.gif';
import gNights from './assets/g-nights.gif';
import gTurn from './assets/g-turn.gif';
import tNose from './assets/t-nose.mp4';
import tChest from './assets/t-chest.mp4';
import tPatient from './assets/t-patient.mp4';
import tPositions from './assets/t-positions.mp4';
import pNose from './assets/t-nose.jpg';
import pChest from './assets/t-chest.jpg';
import pPatient from './assets/t-patient.jpg';
import pPositions from './assets/t-positions.jpg';
import hardware from './assets/hardware.jpg';

export const design: DesignSystem = {
  palette: { bg: '#faf7f2', text: '#1f1b16', accent: '#c44536' },
  fonts: {
    display: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif',
    body: '-apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", system-ui, sans-serif',
  },
  typeScale: { hero: 150, body: 36 },
  radius: 8,
};

// Colours with one meaning each, used the same way on every page.
const C = {
  ink: '#1f1b16',
  soft: '#57504a',
  muted: '#8a8179',
  rule: '#ded6c9',
  panel: '#f1ece3',
  white: '#ffffff',
  night: '#0d0820', // the dark of a thermal frame
  nasal: '#1f5fbf', // airflow at the nose
  chest: '#c2410c', // chest and belly effort
  spo2: '#be123c', // blood oxygen
  cam: '#0f766e', // ApneaEye, the thermal camera
  psg: '#475569', // wired contact sensors (PSG)
};
const SEV = ['#efe0cf', '#e2ad8a', '#cd7354', '#a8322a']; // normal, mild, moderate, severe
const serif = 'var(--osd-font-display)';
const num: CSSProperties = { fontVariantNumeric: 'tabular-nums lining-nums' };
const PARTS = ['The problem', 'Breath as heat', 'A year in a sleep lab', 'From video to a diagnosis', 'Does it work?'];
// Text colours on the dark pages.
const DK = { text: '#f6f1ff', soft: '#b9b2cf', muted: '#8f88a6', warm: '#f6a66a', rule: '#3a3357', nasal: '#6fa8ff', chest: '#f08a52' };

// Every number below is from the paper (arXiv:2611.39743); the table is named beside each block.
const D = {
  events: { hypopnea: 27726, obstructive: 16465, mixed: 540, central: 525, total: 45256 }, // Table 3
  // Table 4. Each row: AHI error (events/h), ICC, exact severity (%), within one band (%)
  t4: [
    { k: 'Chest motion', cam: [11.5, 0.78, 53.4, 89.3], psg: [9.6, 0.862, 61.1, 93.1] },
    { k: 'Nasal airflow', cam: [11.4, 0.78, 60.0, 89.7], psg: [8.4, 0.888, 64.8, 94.4] },
    { k: 'Nasal airflow + chest motion', cam: [9.7, 0.858, 62.1, 93.3], psg: [8.4, 0.887, 64.9, 94.3] },
    { k: 'Nasal + chest + oximeter', cam: [6.8, 0.919, 69.9, 97.9], psg: [6.9, 0.911, 70.3, 97.3] },
  ],
  // Table 5: nights grouped by share of sleep with nostrils in view; AHI error for chest only, then nasal + chest
  vis: [
    { g: 'under 50%', n: 46, T: 10.1, NT: 9.22 },
    { g: '50 to 70%', n: 48, T: 15.75, NT: 12.08 },
    { g: '70 to 90%', n: 80, T: 10.52, NT: 8.95 },
    { g: '90% or more', n: 87, T: 10.85, NT: 9.45 },
  ],
  // Table 8: share of sleep, share of events, nostrils in view (%)
  pos: { supine: [66.6, 74.7, 84.2], left: [13.0, 11.4, 62.6], right: [19.1, 13.3, 54.2] },
};
const nf = (x: number) => x.toLocaleString('en-US');

const fill: CSSProperties = {
  width: '100%',
  height: '100%',
  fontFamily: 'var(--osd-font-body)',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  position: 'relative',
};

// Motion plays once when a page appears. Print and reduced motion show the final state.
const CSS = `
@keyframes ae-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
.ae-draw { stroke-dasharray: 1; animation: ae-draw 3.2s ease-out both }
@keyframes ae-fade { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }
.ae-fade { animation: ae-fade .7s ease-out both }
@keyframes ae-growx { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.ae-growx { transform-box: fill-box; transform-origin: left center; animation: ae-growx 1s cubic-bezier(.2,.7,.2,1) both }
@keyframes ae-pulse { 0%, 100% { opacity: .35 } 50% { opacity: 1 } }
.ae-pulse { animation: ae-pulse 2.86s ease-in-out infinite }
@keyframes ae-on { from { opacity: .18 } to { opacity: 1 } }
.ae-on { opacity: .18; animation: ae-on .25s ease-out forwards }
@keyframes ae-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.ae-fill { transform-origin: left center; animation: ae-fill 10s linear both }
@media (prefers-reduced-motion: reduce) { .ae-draw, .ae-fade, .ae-growx, .ae-pulse { animation: none } }
@media print { .ae-draw, .ae-fade, .ae-growx, .ae-pulse { animation: none } }
`;

// ---------------------------------------------------------------- page chrome

const PageNo = ({ light }: { light?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div style={{ position: 'absolute', right: 110, bottom: 40, fontSize: 22, color: light ? '#8f88a6' : C.muted, ...num }}>
      {current} / {total}
    </div>
  );
};

const Route = ({ part, dark }: { part: number; dark?: boolean }) => (
  <div style={{ position: 'absolute', right: 110, top: 76, display: 'flex', gap: 10 }}>
    {PARTS.map((p, k) => (
      <div key={p} style={{ width: 54, height: 6, borderRadius: 3, background: k + 1 === part ? (dark ? DK.warm : 'var(--osd-accent)') : dark ? DK.rule : C.rule }} />
    ))}
  </div>
);

const Frame = ({
  part,
  title,
  line,
  src,
  dark,
  children,
}: {
  part: number;
  title: ReactNode;
  line?: ReactNode;
  src?: ReactNode;
  dark?: boolean;
  children?: ReactNode;
}) => (
  <div style={dark ? { ...fill, background: C.night, color: DK.text } : fill}>
    <style>{CSS}</style>
    <div
      style={{
        position: 'absolute',
        left: 110,
        top: 62,
        fontSize: 23,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: dark ? DK.warm : 'var(--osd-accent)',
        fontWeight: 600,
      }}
    >
      {part === 0 ? 'ApneaEye' : part === 6 ? 'Backup' : `Part ${part} · ${PARTS[part - 1]}`}
    </div>
    {part > 0 && part < 6 && <Route part={part} dark={dark} />}
    <h2 style={{ position: 'absolute', left: 110, right: 110, top: 100, margin: 0, fontFamily: serif, fontSize: 58, lineHeight: 1.15, fontWeight: 700 }}>
      {title}
    </h2>
    <div
      data-body=""
      style={{ position: 'absolute', left: 110, right: 110, top: 205, bottom: 160, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
    >
      {children}
    </div>
    {line && (
      <div
        style={{
          position: 'absolute',
          left: 110,
          right: 260,
          bottom: 54,
          minHeight: 84,
          display: 'flex',
          alignItems: 'center',
          borderLeft: `4px solid ${dark ? DK.warm : 'var(--osd-accent)'}`,
          paddingLeft: 26,
          fontSize: 31,
          lineHeight: 1.35,
          color: dark ? DK.soft : C.soft,
        }}
      >
        <span>{line}</span>
      </div>
    )}
    {src && (
      <div style={{ position: 'absolute', left: 110, right: 280, bottom: 16, fontSize: 20, color: dark ? DK.muted : C.muted, whiteSpace: 'nowrap' }}>{src}</div>
    )}
    <PageNo light={dark} />
  </div>
);

// A dark page that opens a part with the question it answers.
const Chapter = ({ n, q, sub }: { n: number; q: string; sub: string }) => (
  <div style={{ ...fill, background: C.night, color: DK.text }}>
    <style>{CSS}</style>
    <div style={{ position: 'absolute', left: 110, right: 110, top: 270 }}>
      <div style={{ fontSize: 26, letterSpacing: '0.18em', color: DK.warm, fontWeight: 600, textTransform: 'uppercase' }}>
        Part {n} of 5 · {PARTS[n - 1]}
      </div>
      <p className="ae-fade" style={{ fontFamily: serif, fontSize: 104, lineHeight: 1.12, fontWeight: 700, margin: '30px 0 0', maxWidth: 1600 }}>
        {q}
      </p>
      <p style={{ fontSize: 38, lineHeight: 1.4, color: DK.soft, marginTop: 50, maxWidth: 1300 }}>{sub}</p>
    </div>
    <div style={{ position: 'absolute', left: 110, bottom: 70, display: 'flex', gap: 14 }}>
      {PARTS.map((p, k) => (
        <div key={p} style={{ width: 150, height: 6, borderRadius: 3, background: k < n ? DK.warm : DK.rule }} />
      ))}
    </div>
    <PageNo light />
  </div>
);

// A looping clip made from the study's thermal video, shown with its real pixels.
const Gif = ({ src, w, h }: { src: string; w: number; h: number }) => (
  <img src={src} alt="" style={{ width: w, height: h, display: 'block', imageRendering: 'pixelated', borderRadius: 'var(--osd-radius)', background: C.night }} />
);

// A silent looping clip from the team's earlier recordings.
// Safari and phones only start a clip on their own if the element itself is marked muted, which React does not
// write into the page. So we mark it by hand, start it, and show the player controls if the browser still refuses.
// The still frame is there so the box is never empty.
const startClip = (el: HTMLVideoElement | null) => {
  if (!el) return;
  el.muted = true;
  el.defaultMuted = true;
  el.setAttribute('muted', '');
  el.setAttribute('playsinline', '');
  const go = () => {
    const p = el.play();
    if (p) p.catch(() => { el.controls = true; });
  };
  go();
  el.addEventListener('canplay', go, { once: true });
};

const Clip = ({ src, poster, style }: { src: string; poster: string; style: CSSProperties }) => (
  <video ref={startClip} src={src} poster={poster} autoPlay loop muted playsInline preload="auto" style={{ display: 'block', ...style }} />
);

const Vid = ({ src, poster, w, h }: { src: string; poster: string; w: number; h: number }) => (
  <Clip src={src} poster={poster} style={{ width: w, height: h, borderRadius: 'var(--osd-radius)', background: C.white }} />
);

const DStat = ({ n, label, color = DK.text, size = 96 }: { n: ReactNode; label: ReactNode; color?: string; size?: number }) => (
  <div>
    <div style={{ fontFamily: serif, fontSize: size, fontWeight: 700, lineHeight: 1, color, ...num }}>{n}</div>
    <div style={{ fontSize: 30, lineHeight: 1.35, color: DK.soft, marginTop: 12 }}>{label}</div>
  </div>
);

// ---------------------------------------------------------------- small pieces

// A figure from the paper, on a white plate so its own white background looks deliberate.
const Fig = ({ src, w, h, pad = 22 }: { src: string; w: number; h: number; pad?: number }) => (
  <div style={{ width: w, height: h, boxSizing: 'border-box', background: C.white, border: `1px solid ${C.rule}`, borderRadius: 'var(--osd-radius)', padding: pad }}>
    <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
  </div>
);

const Photo = ({ src, w, h, pos = 'center' }: { src: string; w: number; h: number; pos?: string }) => (
  <img src={src} alt="" style={{ width: w, height: h, objectFit: 'cover', objectPosition: pos, borderRadius: 'var(--osd-radius)', display: 'block' }} />
);

const Cap = ({ children, w }: { children: ReactNode; w?: number }) => (
  <div style={{ fontSize: 24, lineHeight: 1.35, color: C.muted, marginTop: 12, width: w }}>{children}</div>
);

const Stat = ({ n, label, color = C.ink, size = 96, w }: { n: ReactNode; label: ReactNode; color?: string; size?: number; w?: number }) => (
  <div style={{ width: w }}>
    <div style={{ fontFamily: serif, fontSize: size, fontWeight: 700, lineHeight: 1, color, ...num }}>{n}</div>
    <div style={{ fontSize: 29, lineHeight: 1.35, color: C.soft, marginTop: 14 }}>{label}</div>
  </div>
);

const Key = ({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 25, color: C.soft }}>
    <div style={{ width: 34, height: dashed ? 20 : 12, borderRadius: 2, background: dashed ? 'transparent' : color, border: dashed ? `3px dashed ${color}` : 'none', boxSizing: 'border-box' }} />
    {label}
  </div>
);

// A numbered point in a plain list: used where there are three or four things to say.
const Point = ({ n, title, children, color = C.ink, nw = 300, pad = 26 }: { n: ReactNode; title: ReactNode; children?: ReactNode; color?: string; nw?: number; pad?: number }) => (
  <div style={{ display: 'flex', gap: 40, padding: `${pad}px 0`, borderTop: `1px solid ${C.rule}`, alignItems: 'baseline' }}>
    <div style={{ width: nw, flexShrink: 0, fontFamily: serif, fontSize: 66, fontWeight: 700, color, lineHeight: 1, whiteSpace: 'nowrap', ...num }}>{n}</div>
    <div>
      <div style={{ fontSize: 41, fontWeight: 700, lineHeight: 1.25 }}>{title}</div>
      {children && <div style={{ fontSize: 32, lineHeight: 1.4, color: C.soft, marginTop: 8, maxWidth: 1200 }}>{children}</div>}
    </div>
  </div>
);

// ---------------------------------------------------------------- real thermal data

const F = real.frame; // 256 x 192
// The real frame with boxes drawn in its own pixel coordinates.
const RealFrame = ({ w, chest, arrows, src = realFrame }: { w: number; chest?: boolean; arrows?: boolean; src?: string }) => {
  const h = (w * F[1]) / F[0];
  const amax = Math.max(...real.arrows.map((a) => Math.hypot(a[2], a[3])));
  return (
    <div style={{ position: 'relative', width: w, height: h, borderRadius: 'var(--osd-radius)', overflow: 'hidden', background: C.night }}>
      <img src={src} alt="" style={{ width: w, height: h, display: 'block', imageRendering: 'pixelated' }} />
      <svg width={w} height={h} viewBox={`0 0 ${F[0]} ${F[1]}`} style={{ position: 'absolute', left: 0, top: 0 }}>
        {chest && <rect x={real.chest[0]} y={real.chest[1]} width={real.chest[2]} height={real.chest[3]} fill="none" stroke="#ffb38a" strokeWidth={0.9} />}
        {arrows &&
          real.arrows.map((a) => {
            const k = 7 / amax;
            return <line key={`${a[0]},${a[1]}`} x1={a[0]} y1={a[1]} x2={a[0] + a[2] * k} y2={a[1] + a[3] * k} stroke="#ffffff" strokeWidth={0.55} strokeLinecap="round" opacity={0.9} />;
          })}
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------- charts

// Two thin bars per row on one shared axis: the pair is the comparison.
const PairBars = ({
  rows,
  max,
  ticks,
  colors,
  w,
  labelW = 420,
  fmt = (v: number) => String(v),
}: {
  rows: { label: string; sub?: string; a: number; b: number }[];
  max: number;
  ticks: number[];
  colors: [string, string];
  w: number;
  labelW?: number;
  fmt?: (v: number) => string;
}) => {
  const pw = w - labelW - 110;
  const rowH = 104;
  const H = rows.length * rowH;
  return (
    <svg width={w} height={H + 50} style={{ display: 'block', fontFamily: 'inherit' }}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={labelW + (pw * t) / max} x2={labelW + (pw * t) / max} y1={0} y2={H} stroke={C.rule} strokeWidth={1} />
          <text x={labelW + (pw * t) / max} y={H + 34} textAnchor="middle" fontSize={22} fill={C.muted} style={num}>
            {t}
          </text>
        </g>
      ))}
      {rows.map((r, i) => (
        <g key={r.label} transform={`translate(0 ${i * rowH})`}>
          <text x={0} y={r.sub ? 44 : 60} fontSize={30} fontWeight={600} fill={C.ink}>
            {r.label}
          </text>
          {r.sub && (
            <text x={0} y={78} fontSize={23} fill={C.muted}>
              {r.sub}
            </text>
          )}
          <rect className="ae-growx" x={labelW} y={22} width={(pw * r.a) / max} height={26} fill={colors[0]} />
          <text x={labelW + (pw * r.a) / max + 12} y={44} fontSize={28} fontWeight={700} fill={colors[0]} style={num}>
            {fmt(r.a)}
          </text>
          <rect className="ae-growx" x={labelW} y={56} width={(pw * r.b) / max} height={26} fill={colors[1]} />
          <text x={labelW + (pw * r.b) / max + 12} y={78} fontSize={28} fontWeight={700} fill={colors[1]} style={num}>
            {fmt(r.b)}
          </text>
        </g>
      ))}
      <line x1={labelW} x2={labelW} y1={0} y2={H} stroke={C.ink} strokeWidth={1.5} />
    </svg>
  );
};

const HBar = ({ label, sub, v, max, color, w = 1000, labelW = 520 }: { label: string; sub?: string; v: number; max: number; color: string; w?: number; labelW?: number }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: 100, borderTop: `1px solid ${C.rule}` }}>
    <div style={{ width: labelW }}>
      <div style={{ fontSize: 32, fontWeight: 600 }}>{label}</div>
      {sub && <div style={{ fontSize: 24, color: C.muted, marginTop: 2 }}>{sub}</div>}
    </div>
    <div className="ae-growx" style={{ width: Math.max(3, (w * v) / max), height: 30, background: color }} />
    <div style={{ fontSize: 34, fontWeight: 700, color, marginLeft: 18, ...num }}>{nf(v)}</div>
  </div>
);

// ---------------------------------------------------------------- opening

// ---------------------------------------------------------------- part 1: the problem

const Burden: Page = () => (
  <Frame
    part={1}
    title="Almost a billion adults have it"
    line="These are 2019 estimates for obstructive sleep apnea, the common kind. Nearly half of these people have moderate or severe disease."
    src="Benjafield et al., Lancet Respiratory Medicine, 2019"
  >
    <div style={{ display: 'flex', gap: 110, alignItems: 'flex-end' }}>
      <Stat n="936 million" label="adults with obstructive sleep apnea worldwide" color="var(--osd-accent)" size={130} w={820} />
      <Stat n="425 million" label="of them have moderate or severe disease" size={96} w={640} />
    </div>
    <div style={{ marginTop: 90, width: 1700 }}>
      <div style={{ display: 'flex', height: 40 }}>
        <div className="ae-growx" style={{ width: (1700 * 425) / 936, background: 'var(--osd-accent)' }} />
        <div style={{ flex: 1, background: C.rule }} />
      </div>
      <div style={{ display: 'flex', fontSize: 26, marginTop: 12, color: C.soft }}>
        <div style={{ width: (1700 * 425) / 936 }}>moderate or severe: 45%</div>
        <div>mild</div>
      </div>
    </div>
  </Frame>
);

const PSGPage: Page = () => (
  <Frame
    part={1}
    title="The test is a night in hospital, wired up like this"
    line="It is called polysomnography, PSG for short. It needs a lab bed, a technician, and a patient who can fall asleep like this."
    src="Photos from the sleep lab at AIIMS New Delhi, used in the paper with consent"
  >
    <div style={{ display: 'flex', gap: 40, justifyContent: 'center' }}>
      <Photo src={psgPatient} w={700} h={700} />
      <Photo src={psgKit} w={735} h={700} />
    </div>
  </Frame>
);

const India: Page = () => (
  <Frame
    part={1}
    title="In India the test cannot keep up"
    line="That is about 400,000 adults for every bed. The test has to leave the lab."
    src="Both figures as cited in the paper (Garg et al., 2026)"
  >
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 80 }}>
      <Stat n="100,000,000" label="adults in India estimated to have obstructive sleep apnea" color="var(--osd-accent)" size={150} w={1050} />
      <Stat n="250" label="dedicated sleep lab beds in the country" size={150} w={520} />
    </div>
  </Frame>
);

const SigRow = ({ color, name, sensor, what }: { color: string; name: string; sensor: string; what?: string }) => (
  <div style={{ display: 'flex', gap: 28, padding: '24px 0', borderTop: `1px solid ${C.rule}` }}>
    <div style={{ width: 10, borderRadius: 2, background: color, flexShrink: 0 }} />
    <div>
      <div style={{ fontSize: 40, fontWeight: 700, color, lineHeight: 1.2 }}>{name}</div>
      {what && <div style={{ fontSize: 30, lineHeight: 1.4, color: C.soft, marginTop: 6 }}>{what}</div>}
      <div style={{ fontSize: 25, color: C.muted, marginTop: 6 }}>{sensor}</div>
    </div>
  </div>
);

// The airway pictures: the same view on two pages, so going forward shows the tongue fall back.
const Say = ({ children, color = C.ink }: { children: ReactNode; color?: string }) => (
  <p style={{ fontFamily: serif, fontSize: 46, lineHeight: 1.28, fontWeight: 600, margin: '0 0 38px', color }}>{children}</p>
);

const AirwayOpen: Page = () => (
  <Frame part={1} title="In normal sleep, air has a clear path behind the tongue" src="Illustration reused from the team's earlier slides; original source to be credited">
    <div style={{ display: 'flex', gap: 70, alignItems: 'center' }}>
      <img src={airOpen} alt="" style={{ width: 943, height: 690, display: 'block', flexShrink: 0 }} />
      <div>
        <Steps>
          <Step>
            <Say>Air goes in at the nose and mouth, passes behind the tongue, and goes down the windpipe.</Say>
          </Step>
          <Step>
            <Say color={C.soft}>The muscles of the throat hold that path open.</Say>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

const AirwayBlocked: Page = () => (
  <Frame part={1} title="In apnea the tongue and soft palate fall back and block it" src="Illustration reused from the team's earlier slides; original source to be credited">
    <div style={{ display: 'flex', gap: 70, alignItems: 'center' }}>
      <img src={airBlocked} alt="" style={{ width: 943, height: 690, display: 'block', flexShrink: 0 }} />
      <div>
        <Steps>
          <Step>
            <Say color="var(--osd-accent)">The chest keeps pulling, and no air gets through.</Say>
          </Step>
          <Step>
            <Say>Oxygen falls until the brain wakes for a moment and the throat opens.</Say>
          </Step>
          <Step>
            <Say color={C.soft}>Then sleep returns, and so does the blockage. Most people remember none of it.</Say>
          </Step>
        </Steps>
      </div>
    </div>
  </Frame>
);

// The labelled patient photo with everything dimmed except the sensors being talked about.
// Boxes are [x, y, w, h] in the photo's own 1500 x 1500 pixels.
const Spot = ({ boxes, size = 700 }: { boxes: number[][]; size?: number }) => (
  <div style={{ position: 'relative', width: size, height: size, flexShrink: 0, borderRadius: 'var(--osd-radius)', overflow: 'hidden' }}>
    <img src={psgPatient} alt="" style={{ width: size, height: size, display: 'block' }} />
    <svg viewBox="0 0 1500 1500" width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <mask id={`spot-${boxes[0].join('-')}`}>
          <rect width="1500" height="1500" fill="white" />
          {boxes.map((b) => (
            <rect key={b.join()} x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx="18" fill="black" />
          ))}
        </mask>
      </defs>
      <rect width="1500" height="1500" fill={C.night} opacity="0.72" mask={`url(#spot-${boxes[0].join('-')})`} />
    </svg>
  </div>
);

const SensHead: Page = () => (
  <Frame part={1} title="On the head, the sensors ask: is this person asleep?"
    line="The hours of sleep in the final count come from these."
    src="Photo: AIIMS New Delhi, from the paper. Sensor list: paper, Section 2.">
    <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
      <Spot boxes={[[395, 15, 390, 420], [10, 165, 332, 62], [10, 306, 332, 62], [1058, 306, 370, 62]]} />
      <div style={{ width: 900 }}>
        <Steps>
          <Step>
            <SigRow color={C.psg} name="Brain waves (EEG)" what="Awake or asleep, how deep, and every brief arousal." sensor="Electrodes on the scalp" />
          </Step>
          <Step>
            <SigRow color={C.psg} name="Eye movement (EOG)" what="The eyes dart about in dreaming sleep." sensor="Electrodes beside the eyes" />
          </Step>
          <Step>
            <SigRow color={C.psg} name="Muscle tone (EMG)" what="The muscles go slack in dreaming sleep." sensor="Electrode on the chin" />
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const SensBreath: Page = () => (
  <Frame part={1} title="At the nose and around the body: is air moving?"
    line="Air at the nose and effort at the chest. Remember these two."
    src="Photo: AIIMS New Delhi, from the paper. Sensor list: paper, Section 2.">
    <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
      <Spot boxes={[[600, 262, 170, 100], [1000, 70, 462, 62], [1000, 180, 462, 62], [440, 545, 440, 520], [1066, 514, 370, 112], [1131, 766, 369, 112]]} />
      <div style={{ width: 900 }}>
        <Steps>
          <Step>
            <SigRow color={C.nasal} name="Airflow at the nose" what="A thermistor feels the warmth of each breath out. A cannula feels its pressure." sensor="Both sit under the nostrils" />
          </Step>
          <Step>
            <SigRow color={C.chest} name="Effort of the chest and belly" what="Each attempt to breathe stretches a belt, even when no air gets in." sensor="Two elastic belts, one on the chest and one on the abdomen" />
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const SensBlood: Page = () => (
  <Frame part={1} title="On the finger: did the oxygen in the blood fall?"
    line="About ten sensors, one long night, one technician watching. That is the test we are up against."
    src="Photo: AIIMS New Delhi, from the paper. The system (SOMNO HD) also records ECG.">
    <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
      <Spot boxes={[[600, 1150, 330, 280], [1090, 1140, 372, 112], [590, 640, 230, 180], [10, 950, 394, 112]]} />
      <div style={{ width: 900 }}>
        <Steps>
          <Step>
            <SigRow color={C.spo2} name="Blood oxygen (SpO2)" what="It dips some seconds after a missed breath." sensor="A light shining through the fingertip" />
          </Step>
          <Step>
            <SigRow color={C.psg} name="Heart" what="Pulse from the same clip, and the heart's rhythm (ECG)." sensor="Finger clip and chest electrodes" />
          </Step>
          <Step>
            <SigRow color={C.psg} name="The box on the chest" what="It gathers every wire and sends the signals to the technician's screen." sensor="Worn all night" />
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const ThreeSignals: Page = () => (
  <Frame part={1} title="Of all those wires, three decide if a breath was missed"
    line="The full test also records brain activity (EEG). A brief arousal seen there can confirm a hypopnea in place of the oxygen drop."
    src="AASM scoring manual. Photo: AIIMS New Delhi."
  >
    <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
      <Photo src={psgPatient} w={680} h={680} />
      <div style={{ width: 900 }}>
        <Steps>
          <Step>
            <SigRow color={C.nasal} name="Airflow at the nose" what="Is air moving in and out?" sensor="Thermistor and pressure cannula under the nose" />
          </Step>
          <Step>
            <SigRow color={C.chest} name="Effort of the chest and belly" what="Is the body trying to breathe?" sensor="Two elastic belts" />
          </Step>
          <Step>
            <SigRow color={C.spo2} name="Blood oxygen" what="Did oxygen fall afterwards?" sensor="Clip on a finger" />
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const RealOA: Page = () => (
  <Frame
    part={1}
    title="The airway is blocked, and the chest keeps pulling"
    line="Cover the top trace and look only at the middle one. You would say this person is breathing fine."
    src="Sleep-lab recording from our dataset · Figure 1a of the paper"
  >
    <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
      <Fig src={eventOA} w={900} h={700} />
      <div style={{ width: 740 }}>
        <Steps>
          <Step>
            <SigRow color={C.nasal} name="Airflow stops" what="For about 20 seconds almost nothing moves at the nose." sensor="top trace" />
          </Step>
          <Step>
            <SigRow color={C.chest} name="Effort carries on" what="The belts show the chest pulling as hard as before." sensor="middle trace" />
          </Step>
          <Step>
            <SigRow color={C.spo2} name="Oxygen falls, late" what="From 97% to 86%, well after the event began." sensor="bottom trace" />
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const RealHyp: Page = () => (
  <Frame
    part={1}
    title="Most events are quieter than that one"
    line="This is a hypopnea: shallower breathing and a small dip in oxygen. 61% of the events in our data look like this."
    src="Sleep-lab recording from our dataset · Figure 1b of the paper. 27,726 of 45,256 events were hypopneas."
  >
    <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
      <Fig src={eventHyp} w={915} h={700} />
      <div style={{ width: 720 }}>
        <SigRow color={C.nasal} name="Airflow falls by 30% or more" what="It has to stay down for at least ten seconds." sensor="top trace" />
        <SigRow color={C.chest} name="Effort is unchanged" sensor="middle trace" />
        <SigRow color={C.spo2} name="Oxygen drops by 3% or more" what="This is the part of the definition a camera cannot see." sensor="bottom trace" />
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const TD = ({ children, w, color, bold }: { children?: ReactNode; w: number; color?: string; bold?: boolean }) => (
  <div style={{ width: w, color, fontWeight: bold ? 700 : undefined }}>{children}</div>
);

const RuleRow = ({ name, flow, effort, oxy, head }: { name: string; flow: string; effort: string; oxy: string; head?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      minHeight: head ? 70 : 118,
      borderBottom: `${head ? 2 : 1}px solid ${head ? C.ink : C.rule}`,
      fontSize: head ? 26 : 32,
      fontWeight: head ? 700 : 400,
      lineHeight: 1.3,
    }}
  >
    <TD w={380} bold>
      {name}
    </TD>
    <TD w={470} color={head ? C.nasal : undefined}>
      {flow}
    </TD>
    <TD w={430} color={head ? C.chest : undefined}>
      {effort}
    </TD>
    <TD w={420} color={head ? C.spo2 : undefined}>
      {oxy}
    </TD>
  </div>
);

const Rules: Page = () => (
  <Frame
    part={1}
    title="The scoring rules fit in one table"
    line="Read down the effort column. Without airflow, the first two rows look the same as normal breathing."
    src="AASM scoring rules, summarised from Table 1 of the paper. Every event must last at least 10 seconds."
  >
    <div style={{ width: 1700 }}>
      <Steps>
        <RuleRow head name="Event" flow="Airflow at the nose" effort="Chest and belly effort" oxy="Blood oxygen" />
        <Step>
          <RuleRow name="Obstructive apnea" flow="falls by 90% or more" effort="continues" oxy="not part of the rule" />
        </Step>
        <Step>
          <RuleRow name="Hypopnea" flow="falls by 30% or more" effort="continues" oxy="drops by 3%, or the sleeper is roused" />
        </Step>
        <Step>
          <RuleRow name="Central apnea" flow="falls by 90% or more" effort="stops as well" oxy="not part of the rule" />
        </Step>
      </Steps>
    </div>
  </Frame>
);

const SevBand = ({ i, name, range, n }: { i: number; name: string; range: string; n: number }) => (
  <div style={{ width: 413 }}>
    <div className="ae-growx" style={{ height: 70, background: SEV[i], animationDelay: `${i * 0.2}s` }} />
    <div style={{ fontSize: 40, fontWeight: 700, marginTop: 20 }}>{name}</div>
    <div style={{ fontSize: 30, color: C.soft, marginTop: 4, ...num }}>{range} events an hour</div>
    <div style={{ fontSize: 26, color: C.muted, marginTop: 14, ...num }}>{n} of our 261 patients</div>
  </div>
);

const AHI: Page = () => (
  <Frame
    part={1}
    title="One number decides the diagnosis"
    line="Doctors treat by band. An index of 60 and an index of 80 get the same treatment, so I will keep coming back to bands."
    src="Severity bands: AASM. Patient counts: Table 3 of the paper."
  >
    <div style={{ fontFamily: serif, fontSize: 54, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
      <span style={{ color: 'var(--osd-accent)' }}>Apnea-hypopnea index</span> <span style={{ color: C.muted }}>=</span> (apneas + hypopneas) <span style={{ color: C.muted }}>÷</span> hours asleep
    </div>
    <div style={{ fontSize: 32, color: C.soft, marginTop: 18 }}>An event is an apnea or a hypopnea. The index, AHI for short, counts both.</div>
    <div style={{ display: 'flex', gap: 16, marginTop: 60 }}>
      <SevBand i={0} name="Normal" range="under 5" n={31} />
      <SevBand i={1} name="Mild" range="5 to 15" n={69} />
      <SevBand i={2} name="Moderate" range="15 to 30" n={63} />
      <SevBand i={3} name="Severe" range="30 or more" n={98} />
    </div>
  </Frame>
);

const Mark = ({ v }: { v: 'yes' | 'no' | 'some' }) => (
  <div style={{ width: 300, display: 'flex', justifyContent: 'center' }}>
    <svg width={36} height={36} viewBox="0 0 36 36">
      {v === 'yes' && <circle cx={18} cy={18} r={11} fill={C.ink} />}
      {v === 'no' && <circle cx={18} cy={18} r={10} fill="none" stroke={C.rule} strokeWidth={2.5} />}
      {v === 'some' && (
        <>
          <circle cx={18} cy={18} r={10} fill="none" stroke={C.muted} strokeWidth={2.5} />
          <path d="M18 7 A11 11 0 0 1 18 29 Z" fill={C.muted} />
        </>
      )}
    </svg>
  </div>
);

const MRow = ({ name, eg, a, e, c, hi }: { name: string; eg?: string; a: 'yes' | 'no'; e: 'yes' | 'no'; c: 'yes' | 'no' | 'some'; hi?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: 62,
      borderBottom: `1px solid ${C.rule}`,
      background: hi ? C.white : 'transparent',
      fontSize: 30,
      fontWeight: hi ? 700 : 400,
      color: hi ? C.cam : C.ink,
    }}
  >
    <div style={{ width: 760, paddingLeft: 16 }}>
      {name}
      {eg && <span style={{ color: C.muted, fontSize: 24, fontWeight: 400 }}> · {eg}</span>}
    </div>
    <Mark v={a} />
    <Mark v={e} />
    <Mark v={c} />
  </div>
);

const Modalities: Page = () => (
  <Frame
    part={1}
    title="Unobtrusive methods so far sense only movement"
    line="The ApneaApp authors wrote in 2015 that an obstructive event may barely show in chest movement but would show at the nose."
    src="Table 2 of the paper. Filled circle: measured. Half circle: depends on where the sensor is placed."
  >
    <div style={{ width: 1680 }}>
      <div style={{ display: 'flex', height: 58, alignItems: 'center', fontSize: 25, fontWeight: 700, borderBottom: `2px solid ${C.ink}` }}>
        <div style={{ width: 760, paddingLeft: 16 }}>Method</div>
        <div style={{ width: 300, textAlign: 'center', color: C.nasal }}>Airflow at the nose</div>
        <div style={{ width: 300, textAlign: 'center', color: C.chest }}>Breathing effort</div>
        <div style={{ width: 300, textAlign: 'center' }}>Nothing on the body</div>
      </div>
      <Steps>
        <MRow name="Sleep lab test (PSG)" a="yes" e="yes" c="no" />
        <MRow name="Home sleep test kit" a="yes" e="yes" c="no" />
        <MRow name="Smartwatch" eg="heart rate, oxygen, movement" a="no" e="no" c="no" />
        <MRow name="Accelerometer" eg="worn, or under the mattress" a="no" e="yes" c="some" />
        <MRow name="Wi-Fi sensing" a="no" e="yes" c="yes" />
        <MRow name="Sonar and other acoustic sensing" eg="ApneaApp" a="no" e="yes" c="yes" />
        <MRow name="Near-infrared camera" a="no" e="yes" c="yes" />
        <Step>
          <MRow name="Thermal camera" eg="this work" a="yes" e="yes" c="yes" hi />
        </Step>
      </Steps>
    </div>
  </Frame>
);

const Gap: Page = () => (
  <div style={{ ...fill, background: C.night, color: '#f6f1ff' }}>
    <style>{CSS}</style>
    <div style={{ position: 'absolute', left: 110, right: 110, top: 280 }}>
      <div style={{ fontSize: 26, letterSpacing: '0.18em', color: '#f6a66a', fontWeight: 600 }}>THE QUESTION WE SET OUT TO ANSWER</div>
      <p style={{ fontFamily: serif, fontSize: 96, lineHeight: 1.14, fontWeight: 700, margin: '30px 0 0', maxWidth: 1560 }}>
        Can we measure airflow at the nose without touching the person?
      </p>
      <p style={{ fontSize: 38, lineHeight: 1.4, color: '#b9b2cf', marginTop: 56, maxWidth: 1250 }}>
        With airflow and effort together, a contactless system could score a night the way a physician does.
      </p>
    </div>
    <PageNo light />
  </div>
);

// ---------------------------------------------------------------- part 2: breath as heat

const InhaleExhalePage: Page = () => (
  <Frame
    part={2}
    title="Breathing in cools the nostrils. Breathing out warms them."
    line="Room air is cooler than the body and air from the lungs is warmer. The nostrils swing between the two with every breath."
    src="Thermal images · Figure 5 of the paper"
  >
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Fig src={inhaleExhale} w={1500} h={700} pad={0} />
    </div>
  </Frame>
);


const SpecRow = ({ k, v }: { k: string; v: string }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', padding: '20px 0', borderTop: `1px solid ${C.rule}` }}>
    <div style={{ width: 300, fontSize: 29, color: C.soft }}>{k}</div>
    <div style={{ fontFamily: serif, fontSize: 46, fontWeight: 700, ...num }}>{v}</div>
  </div>
);

const CameraPage: Page = () => (
  <Frame
    part={2}
    title="The camera in numbers"
    line="It records the heat a body gives off, so a dark bedroom is fine. It is a small part you can buy off the shelf."
    src="Topdon TC001 long-wave infrared camera with a Raspberry Pi 5 · Section 4.1.2 and Figure 2a of the paper"
  >
    <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
      <div>
        <RealFrame w={840} />
        <Cap>One full frame from a study night</Cap>
      </div>
      <div style={{ width: 760 }}>
        <SpecRow k="Resolution" v="256 × 192 pixels" />
        <SpecRow k="Frame rate" v="25 per second" />
        <SpecRow k="Sensitivity" v="under 0.04 °C" />
        <SpecRow k="Wavelength" v="8 to 14 µm" />
        <SpecRow k="Field of view" v="56° × 42°" />
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

// ---------------------------------------------------------------- part 3: the data

const LabPage: Page = () => (
  <Frame
    part={3}
    title="Every patient got the real test, with our camera alongside"
    line="Sleep physicians scored each night from the wired sensors and a senior physician checked it. Their scoring is what we compare against."
    src="Sleep lab at AIIMS New Delhi, September 2025 to September 2026 · Figure 6 of the paper"
  >
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Fig src={labSetup} w={1700} h={640} pad={8} />
    </div>
  </Frame>
);

const Excl = ({ n, label }: { n: number; label: string }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, padding: '16px 0', borderTop: `1px solid ${C.rule}`, width: 1700 }}>
    <div style={{ fontFamily: serif, fontSize: 50, fontWeight: 700, width: 90, textAlign: 'right', ...num }}>{n}</div>
    <div style={{ fontSize: 32, color: C.soft }}>{label}</div>
  </div>
);

const Funnel: Page = () => (
  <Frame
    part={3}
    title="316 people enrolled. We kept 261 nights."
    line="The biggest loss is nights where the face was mostly out of view. A home version would have to warn the user about that."
    src="Section 4.1.4 of the paper"
  >
    <div style={{ display: 'flex', height: 54, width: 1700 }}>
      <div className="ae-growx" style={{ width: (1700 * 261) / 316, background: C.cam }} />
      <div style={{ flex: 1, background: C.rule }} />
    </div>
    <div style={{ display: 'flex', width: 1700, fontSize: 30, marginTop: 14, marginBottom: 50 }}>
      <div style={{ width: (1700 * 261) / 316, fontWeight: 700, color: C.cam }}>261 kept</div>
      <div style={{ color: C.soft }}>55 left out</div>
    </div>
    <Steps>
      <Step>
        <Excl n={23} label="the face was in view for under 30% of the night" />
      </Step>
      <Step>
        <Excl n={15} label="the thermal recording had a problem" />
      </Step>
      <Step>
        <Excl n={11} label="the patient wore a CPAP mask" />
      </Step>
      <Step>
        <Excl n={6} label="the patient slept for under 2 hours" />
      </Step>
    </Steps>
  </Frame>
);

const DataNumbers: Page = () => (
  <Frame
    part={3}
    title="What we ended up with"
    line="These are people referred to a sleep clinic, so most of them have apnea: 230 of the 261 have an index of 5 or more."
    src="Table 3 of the paper"
  >
    <div style={{ display: 'flex', gap: 110, alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 46 }}>
        <Stat n="261" label="nights, one per patient" color={C.cam} size={130} w={700} />
        <Stat n="2,006.8 hours" label="of thermal video with the sleep study alongside" size={84} w={700} />
        <Stat n="45,256" label="breathing events scored by physicians" size={84} w={700} />
      </div>
      <div style={{ width: 800 }}>
        <SpecRow k="Men / women" v="138 / 123" />
        <SpecRow k="Age" v="18 to 76, mean 45" />
        <SpecRow k="Weight" v="46 to 105 kg, mean 75" />
        <SpecRow k="Night length" v="3.8 to 9.8 h, mean 7.7" />
        <SpecRow k="Index (AHI)" v="0.3 to 113, median 22" />
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const EventMix: Page = () => (
  <Frame
    part={3}
    title="Almost every event is a hypopnea or an obstructive apnea"
    line="Central apneas are rare in this group: 525 in a year of nights. I will come back to that when we get to limits."
    src="Table 3 of the paper"
  >
    <div>
      <HBar label="Hypopnea" sub="airflow reduced" v={D.events.hypopnea} max={D.events.hypopnea} color={C.nasal} />
      <HBar label="Obstructive apnea" sub="airflow stops, effort continues" v={D.events.obstructive} max={D.events.hypopnea} color={C.chest} />
      <HBar label="Mixed apnea" v={D.events.mixed} max={D.events.hypopnea} color={C.muted} />
      <HBar label="Central apnea" sub="airflow and effort both stop" v={D.events.central} max={D.events.hypopnea} color={C.muted} />
      <div style={{ borderTop: `1px solid ${C.rule}` }} />
    </div>
  </Frame>
);

const ScalePage: Page = () => (
  <Frame
    part={3}
    title="Earlier camera and phone studies had 30 to 40 people"
    line="Real patients turn over and pull up blankets, and they have events that no volunteer can act out."
    src="ApneaApp: Nandakumar et al., 2015. Thermal and near-infrared cameras: Scebba et al., 2020."
  >
    <div>
      <HBar label="ApneaEye" sub="clinic patients, real overnight sleep" v={261} max={261} color={C.cam} w={900} labelW={640} />
      <HBar label="ApneaApp, phone sonar" sub="clinic patients, chest movement only" v={37} max={261} color={C.muted} w={900} labelW={640} />
      <HBar label="Thermal + near-infrared cameras" sub="healthy volunteers simulating apneas" v={30} max={261} color={C.muted} w={900} labelW={640} />
      <div style={{ borderTop: `1px solid ${C.rule}` }} />
    </div>
  </Frame>
);

// ---------------------------------------------------------------- part 4: from video to events

const PipeRow = ({ k, title, text }: { k: string; title: string; text: string }) => (
  <div style={{ display: 'flex', gap: 30, padding: '22px 0', borderTop: `1px solid ${C.rule}`, alignItems: 'baseline' }}>
    <div style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: 'var(--osd-accent)', width: 50 }}>{k}</div>
    <div>
      <div style={{ fontSize: 36, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 28, lineHeight: 1.4, color: C.soft, marginTop: 4 }}>{text}</div>
    </div>
  </div>
);

const PipelinePage: Page = () => (
  <Frame part={4} title="The system figure from the paper" src="System figure prepared for the paper. The signals drawn inside it are illustrative.">
    <div style={{ display: 'flex', gap: 70, alignItems: 'center' }}>
      <Fig src={archFull} w={800} h={712} pad={14} />
      <div style={{ width: 830 }}>
        <Steps>
          <Step>
            <PipeRow k="a" title="Find the nose and the chest" text="Two detectors, one inside the other" />
          </Step>
          <Step>
            <PipeRow k="b" title="Read three signals" text="Two from the nostrils, one from the chest" />
          </Step>
          <Step>
            <PipeRow k="c" title="Mark events, then type them" text="A probability for every second, then apnea or hypopnea" />
          </Step>
          <Step>
            <PipeRow k="d" title="Count over the night" text="Events per hour of sleep, and a severity band" />
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

// The pixels around a volunteer's nose, 36 x 27 of them, with a line between every pixel.
const PixelCrop = ({ w }: { w: number }) => {
  const h = (w * 27) / 36;
  const lines: ReactNode[] = [];
  for (let i = 0; i <= 36; i++) lines.push(<line key={`v${i}`} x1={i} x2={i} y1={0} y2={27} stroke="#ffffff" strokeWidth={0.03} opacity={0.35} />);
  for (let k = 0; k <= 27; k++) lines.push(<line key={`h${k}`} x1={0} x2={36} y1={k} y2={k} stroke="#ffffff" strokeWidth={0.03} opacity={0.35} />);
  return (
    <div style={{ position: 'relative', width: w, height: h, borderRadius: 'var(--osd-radius)', overflow: 'hidden' }}>
      <img src={volNose} alt="" style={{ width: w, height: h, display: 'block', imageRendering: 'pixelated' }} />
      <svg width={w} height={h} viewBox="0 0 36 27" style={{ position: 'absolute', left: 0, top: 0 }}>
        {lines}
      </svg>
    </div>
  );
};

const TinyPage: Page = () => (
  <Frame
    part={4}
    title="The hard part: the nostrils are about 9 pixels wide"
    line="The two darker patches inside the green box are the nostrils. On average the box is 9 by 6 pixels, and about 12 of those are nostril."
    src="A volunteer recording at IIT Gandhinagar with the nostril box in green. Box size and nostril pixel count: Sections 4.2.2 and 5.4 of the paper."
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 60, justifyContent: 'center' }}>
      <div>
        <img src={volFrame} alt="" style={{ width: 780, height: 585, display: 'block', imageRendering: 'pixelated', borderRadius: 'var(--osd-radius)' }} />
        <Cap>The full frame, 256 × 192 pixels</Cap>
      </div>
      <div className="ae-fade">
        <PixelCrop w={860} />
        <Cap>The area around the box, enlarged. Each square is one pixel.</Cap>
      </div>
    </div>
  </Frame>
);

const Cell = ({ children, w, bold, color, align = 'right' }: { children?: ReactNode; w: number; bold?: boolean; color?: string; align?: 'left' | 'right' | 'center' }) => (
  <div style={{ width: w, textAlign: align, fontWeight: bold ? 700 : undefined, color, ...num }}>{children}</div>
);

const DetRow = ({ name, p, r, m, head }: { name: string; p: string; r: string; m: string; head?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: head ? 56 : 84, borderBottom: `${head ? 2 : 1}px solid ${head ? C.ink : C.rule}`, fontSize: head ? 24 : 34, fontWeight: head ? 700 : 400 }}>
    <Cell w={330} align="left" bold>
      {name}
    </Cell>
    <Cell w={170}>{p}</Cell>
    <Cell w={170}>{r}</Cell>
    <Cell w={170}>{m}</Cell>
  </div>
);

const TwoStage: Page = () => (
  <Frame
    part={4}
    title="Find the face first, then look for the nostrils inside it"
    line="We run it once a second and take the median of 11 detections, so the box holds still. If the nose is lost for over 2 seconds, we say so."
    src="RT-DETR-L, trained on 20 separate pilot participants, four-fold cross-validation · Table 7 and Section 4.2.1 of the paper"
  >
    <div style={{ display: 'flex', gap: 70, alignItems: 'center' }}>
      <Fig src={archA} w={790} h={700} pad={14} />
      <div style={{ width: 840 }}>
        <div style={{ fontSize: 30, color: C.soft, lineHeight: 1.4, marginBottom: 30 }}>
          A tiny target is easier to find in a crop where it is bigger. The crop is a square 1.6 times the size of the face.
        </div>
        <DetRow head name="How well it finds them" p="Precision" r="Recall" m="mAP" />
        <DetRow name="Nostrils" p="0.873" r="0.803" m="0.813" />
        <DetRow name="Chest" p="0.898" r="0.879" m="0.909" />
      </div>
    </div>
  </Frame>
);

const IouGrid = ({ dx, dy, label, iou, frac }: { dx: number; dy: number; label: string; iou: string; frac: string }) => {
  const c = 40;
  const lines: ReactNode[] = [];
  for (let i = 0; i <= 12; i++) lines.push(<line key={`v${i}`} x1={i * c} x2={i * c} y1={0} y2={9 * c} stroke={C.rule} strokeWidth={1} />);
  for (let j = 0; j <= 9; j++) lines.push(<line key={`h${j}`} x1={0} x2={12 * c} y1={j * c} y2={j * c} stroke={C.rule} strokeWidth={1} />);
  return (
    <div style={{ width: 480 }}>
      <svg width={481} height={361}>
        {lines}
        <rect x={(1 + dx) * c} y={(1 + dy) * c} width={(9 - dx) * c} height={(6 - dy) * c} fill={C.nasal} opacity={0.16} />
        <rect x={c} y={c} width={9 * c} height={6 * c} fill="none" stroke={C.nasal} strokeWidth={3} />
        <rect className="ae-fade" x={(1 + dx) * c} y={(1 + dy) * c} width={9 * c} height={6 * c} fill="none" stroke={C.chest} strokeWidth={3} strokeDasharray="10 7" />
      </svg>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 14 }}>
        <div style={{ fontFamily: serif, fontSize: 68, fontWeight: 700, ...num }}>{iou}</div>
        <div style={{ fontSize: 26, color: C.muted, ...num }}>{frac} pixels</div>
      </div>
      <div style={{ fontSize: 29, color: C.soft }}>{label}</div>
    </div>
  );
};

const IouPage: Page = () => (
  <Frame
    part={4}
    title="On a box this small, being one pixel off costs a lot"
    line="The usual pass mark for a detector is an overlap of 0.5. For the nostril box we use 0.25, and say so."
    src="Overlap is intersection over union. A 9 × 6 box on a pixel grid · Appendix B of the paper"
  >
    <div style={{ display: 'flex', gap: 34, marginBottom: 20 }}>
      <Key color={C.nasal} label="true box" />
      <Key color={C.chest} label="detected box" dashed />
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <Steps>
        <Step>
          <IouGrid dx={1} dy={0} label="1 pixel sideways" iou="0.80" frac="48 / 60" />
        </Step>
        <Step>
          <IouGrid dx={1} dy={1} label="1 pixel diagonally" iou="0.59" frac="40 / 68" />
        </Step>
        <Step>
          <IouGrid dx={2} dy={2} label="2 pixels diagonally" iou="0.35" frac="28 / 80" />
        </Step>
      </Steps>
    </div>
  </Frame>
);


const Readout: Page = () => (
  <Frame
    part={4}
    title="Signal 1b: a small network learns how big each breath is"
    line="Its teacher is the nasal pressure sensor from the sleep study. We need that sensor to train, and never when the system runs."
    src="Section 4.2.2 of the paper. Each night is read by a network that never saw that patient. Figure: illustrative signals."
  >
    <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
      <Fig src={archB} w={420} h={712} pad={12} />
      <div style={{ width: 1180 }}>
        <Steps>
          <Step>
            <Point n="in" nw={130} title="A 32 × 32 patch around the nostrils, five times a second">
              Two channels: how each pixel is changing, and what the patch looks like on average.
            </Point>
          </Step>
          <Step>
            <Point n="net" nw={130} title="Look at each frame, then across 6 seconds either side">
              A small convolutional encoder, then dilated convolutions over time.
            </Point>
          </Step>
          <Step>
            <Point n="out" nw={130} title="The size of each breath, against that person's usual breath" color={C.nasal}>
              A drop in this number is what an apnea or hypopnea looks like.
            </Point>
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const WindowPage: Page = () => (
  <Frame
    part={4}
    title="Why not label each minute as event or no event?"
    line="This one minute holds three scored events. A label for the whole minute counts one. To count events you need where each starts and ends."
    src="Sleep-lab signals from a test night · Figure 4 of the paper"
  >
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Fig src={multiWindow} w={1700} h={690} />
    </div>
  </Frame>
);

const SegModel: Page = () => (
  <Frame
    part={4}
    title="So the model gives a probability for every second"
    src="Section 4.3 of the paper. Figure: illustrative signals."
  >
    <div style={{ display: 'flex', gap: 70, alignItems: 'center' }}>
      <Fig src={archC1} w={640} h={712} pad={12} />
      <div style={{ width: 990 }}>
        <Steps>
          <Step>
            <Point n="10 min" nw={250} title="It reads ten minutes at a time">
              Three signals at 10 Hz, each with its in-view channel.
            </Point>
          </Step>
          <Step>
            <Point n="2.3 M" nw={250} title="A one-dimensional U-Net">
              2.3 million parameters, which is small.
            </Point>
          </Step>
          <Step>
            <Point n="1 s" nw={250} title="One probability per second" color={C.cam}>
              Threshold it, merge neighbours, and drop anything shorter than 10 seconds.
            </Point>
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const SegReal: Page = () => (
  <Frame
    part={4}
    title="Three minutes from a real night"
    line="Grey bands are the events the physician marked. The black bars underneath are ours, from the camera alone."
    src="Signals extracted by ApneaEye from thermal video, with the model's output · Figure 2d of the paper"
  >
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Fig src={heroD} w={1700} h={520} pad={26} />
    </div>
    <div style={{ display: 'flex', gap: 60, marginTop: 30 }}>
      <Key color={C.nasal} label="airflow, from the nostril pixels" />
      <Key color={C.chest} label="chest motion, from optical flow" />
      <Key color={C.ink} label="the model's event probability" />
    </div>
  </Frame>
);

// ---------------------------------------------------------------- part 5: how well it works

const RRRow = ({ name, vs, med, mean, within, color, head }: { name: string; vs: string; med: string; mean: string; within: string; color?: string; head?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: head ? 60 : 130, borderBottom: `${head ? 2 : 1}px solid ${head ? C.ink : C.rule}`, fontSize: head ? 24 : 34, fontWeight: head ? 700 : 400 }}>
    <div style={{ width: 620 }}>
      <div style={{ fontWeight: 700, color }}>{name}</div>
      {!head && <div style={{ fontSize: 25, color: C.muted, marginTop: 4 }}>{vs}</div>}
    </div>
    <Cell w={330} bold={!head} color={color}>
      {head ? med : <span style={{ fontFamily: serif, fontSize: 64 }}>{med}</span>}
    </Cell>
    <Cell w={330}>{mean}</Cell>
    <Cell w={400}>{within}</Cell>
  </div>
);

const RRPage: Page = () => (
  <Frame
    part={5}
    title="The breathing-rate table"
    line="During normal sleep the breathing rate from the camera is typically within a fraction of a breath of the wired sensor it replaces. Errors are absolute errors, aggregated over all windows."
    src="Breaths per minute over 30 s windows, 261 nights, event-free sleep · Table 6 of the paper"
  >
    <div style={{ width: 1680 }}>
      <RRRow head name="Signal from the camera" vs="" med="Median absolute error" mean="Mean absolute error" within="Within 2 breaths a minute" />
      <Steps>
        <Step>
          <RRRow name="Airflow, from the nostrils" vs="against the thermistor under the nose" med="0.15" mean="1.96" within="80%" color={C.nasal} />
        </Step>
        <Step>
          <RRRow name="Effort, from the chest" vs="against the chest belt" med="0.29" mean="2.19" within="78%" color={C.chest} />
        </Step>
      </Steps>
    </div>
  </Frame>
);

const Delta = ({ label, sub, a, b, change }: { label: string; sub: string; a: string; b: string; change: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: 132, borderTop: `1px solid ${C.rule}` }}>
    <div style={{ width: 560 }}>
      <div style={{ fontSize: 36, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 25, color: C.muted, marginTop: 4 }}>{sub}</div>
    </div>
    <div style={{ width: 280, fontFamily: serif, fontSize: 64, fontWeight: 700, color: C.chest, textAlign: 'right', ...num }}>{a}</div>
    <svg width={130} height={40} viewBox="0 0 130 40">
      <path d="M36 20 H94 M82 10 L96 20 L82 30" fill="none" stroke={C.muted} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{ width: 280, fontFamily: serif, fontSize: 64, fontWeight: 700, color: C.cam, ...num }}>{b}</div>
    <div style={{ fontSize: 34, color: C.soft, ...num }}>{change}</div>
  </div>
);

const NasalHelps: Page = () => (
  <Frame
    part={5}
    title="Seeing the nose makes every result better"
    line="Nose alone and chest alone do about equally well. The gain comes from having both, which is how a physician scores."
    src="Thermal camera only, 261 nights · Table 4 of the paper"
  >
    <div style={{ display: 'flex', gap: 34, marginBottom: 18 }}>
      <Key color={C.chest} label="chest motion only" />
      <Key color={C.cam} label="ApneaEye: nasal airflow + chest motion" />
    </div>
    <div>
      <Steps>
        <Step>
          <Delta label="Index error" sub="events an hour, lower is better" a="11.5" b="9.7" change="1.8 lower" />
        </Step>
        <Step>
          <Delta label="Exact severity band" sub="share of nights" a="53.4%" b="62.1%" change="8.7 points higher" />
        </Step>
        <Step>
          <Delta label="Within one band" sub="share of nights" a="89.3%" b="93.3%" change="4.0 points higher" />
        </Step>
        <Step>
          <Delta label="Agreement with the lab" sub="intraclass correlation" a="0.780" b="0.858" change="" />
        </Step>
      </Steps>
      <div style={{ borderTop: `1px solid ${C.rule}` }} />
    </div>
  </Frame>
);

const SeverityCM: Page = () => (
  <Frame
    part={5}
    title="When the band is wrong, it is usually the next one"
    line="Mild and moderate are the hard calls. A few events an hour is enough to move a night across the line."
    src="Rows: the physician's band. Columns: ours. Share of each row, with the number of nights · Figure 7b of the paper"
  >
    <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
      <Fig src={cmB} w={790} h={704} pad={18} />
      <div style={{ width: 820 }}>
        <Steps>
          <Step>
            <Point n="81 of 98" nw={330} title="severe nights were called severe" color={C.cam} />
          </Step>
          <Step>
            <Point n="5 of 98" nw={330} title="severe nights were called normal or mild" />
          </Step>
          <Step>
            <Point n="1 of 31" nw={330} title="normal nights was called severe" />
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const AgreementPage: Page = () => (
  <Frame
    part={5}
    title="Across patients we do not lean high or low"
    line="The mean difference is −0.2 events an hour. A single night is another matter: the 95% range is about 25 either way."
    src="Each dot is a night. Left: our index minus the lab's. Right: ours against the lab's · Figure 8 of the paper"
  >
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Fig src={ahiAgreement} w={1700} h={705} />
    </div>
  </Frame>
);

const VsContact: Page = () => (
  <Frame
    part={5}
    title="How much do we lose by not touching the patient?"
    line="We gave the wired sensors' signals to the same model. The camera is behind by one or two events an hour, until oximetry is added."
    src="Index error in events an hour, lower is better, 261 nights · Table 4 of the paper"
  >
    <div style={{ display: 'flex', gap: 34, marginBottom: 14 }}>
      <Key color={C.cam} label="thermal camera" />
      <Key color={C.psg} label="wired sensors, same model" />
    </div>
    <PairBars
      w={1700}
      labelW={520}
      max={12}
      ticks={[0, 2, 4, 6, 8, 10, 12]}
      colors={[C.cam, C.psg]}
      fmt={(v) => v.toFixed(1)}
      rows={D.t4.map((r) => ({ label: r.k, a: r.cam[0], b: r.psg[0] }))}
    />
  </Frame>
);

const T4Row = ({ r, hi }: { r: (typeof D.t4)[number]; hi?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: 112, borderBottom: `1px solid ${C.rule}`, fontSize: 37, background: hi ? C.white : 'transparent', fontWeight: hi ? 700 : 400 }}>
    <Cell w={500} align="left">
      <span style={{ paddingLeft: 14 }}>{r.k}</span>
    </Cell>
    <Cell w={140}>{r.cam[0].toFixed(1)}</Cell>
    <Cell w={140}>{r.cam[1].toFixed(3)}</Cell>
    <Cell w={140}>{r.cam[2].toFixed(1)}</Cell>
    <Cell w={140}>{r.cam[3].toFixed(1)}</Cell>
    <Cell w={60} />
    <Cell w={140} color={C.psg}>{r.psg[0].toFixed(1)}</Cell>
    <Cell w={140} color={C.psg}>{r.psg[1].toFixed(3)}</Cell>
    <Cell w={140} color={C.psg}>{r.psg[2].toFixed(1)}</Cell>
    <Cell w={140} color={C.psg}>{r.psg[3].toFixed(1)}</Cell>
  </div>
);

const FullTable: Page = () => (
  <Frame
    part={5}
    title="The full table, for those who want every number"
    line="Two rows to remember. With nothing on the body: 9.7. With a finger oximeter added: 6.8, level with the wired sensors."
    src="Exact: nights put in the right severity band. ±1 band: within one band. 261 nights · Table 4 of the paper"
  >
    <div style={{ width: 1700 }}>
      <div style={{ display: 'flex', fontSize: 27, fontWeight: 700, height: 50, alignItems: 'center' }}>
        <Cell w={500} align="left" />
        <Cell w={560} align="center" color={C.cam}>
          Thermal camera
        </Cell>
        <Cell w={60} />
        <Cell w={560} align="center" color={C.psg}>
          Wired sensors
        </Cell>
      </div>
      <div style={{ display: 'flex', fontSize: 22, fontWeight: 600, color: C.soft, height: 62, alignItems: 'center', borderBottom: `2px solid ${C.ink}`, lineHeight: 1.15 }}>
        <Cell w={500} align="left">
          <span style={{ paddingLeft: 14 }}>Signals given to the model</span>
        </Cell>
        <Cell w={140}>Index error</Cell>
        <Cell w={140}>ICC</Cell>
        <Cell w={140}>Exact %</Cell>
        <Cell w={140}>±1 band %</Cell>
        <Cell w={60} />
        <Cell w={140}>Index error</Cell>
        <Cell w={140}>ICC</Cell>
        <Cell w={140}>Exact %</Cell>
        <Cell w={140}>±1 band %</Cell>
      </div>
      <T4Row r={D.t4[0]} />
      <T4Row r={D.t4[1]} />
      <T4Row r={D.t4[2]} hi />
      <T4Row r={D.t4[3]} hi />
    </div>
  </Frame>
);

const Spo2Page: Page = () => (
  <Frame
    part={5}
    title="Add a clip on one finger and the gap closes"
    line="Oxygen is the third signal, and heat cannot show it. With an oximeter added, the camera is level with the wired sensors."
    src="Camera signals plus the sleep study's oximeter, 261 nights · Table 4 of the paper"
  >
    <div style={{ display: 'flex', gap: 34, marginBottom: 18 }}>
      <Key color={C.cam} label="camera + oximeter" />
      <Key color={C.psg} label="wired sensors + oximeter" />
    </div>
    <PairBars
      w={1700}
      labelW={520}
      max={100}
      ticks={[0, 20, 40, 60, 80, 100]}
      colors={[C.cam, C.psg]}
      fmt={(v) => `${v.toFixed(1)}%`}
      rows={[
        { label: 'Exact severity band', sub: 'share of nights', a: 69.9, b: 70.3 },
        { label: 'Within one band', sub: 'share of nights', a: 97.9, b: 97.3 },
      ]}
    />
    <div style={{ display: 'flex', gap: 100, marginTop: 40 }}>
      <Stat n="6.8" label="events an hour: index error with the camera" color={C.cam} size={96} w={560} />
      <Stat n="6.9" label="events an hour: index error with wired sensors" color={C.psg} size={96} w={560} />
    </div>
  </Frame>
);

const EventLevel: Page = () => (
  <Frame
    part={5}
    title="Second by second, the camera is weaker than its totals"
    line="We mark 64% of the seconds that lie inside an event. Over a whole night the misses and false alarms roughly balance: the mean index error was −0.2."
    src="Left: every second of sleep, event or not. Right: detected events, apnea or hypopnea · Figures 7a and 7c of the paper"
  >
    <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
      <Fig src={cmA} w={560} h={520} pad={14} />
      <Fig src={cmC} w={545} h={520} pad={14} />
      <div style={{ width: 480 }}>
        <Stat n="70%" label="of apneas typed as apneas" size={84} />
        <div style={{ height: 40 }} />
        <Stat n="65%" label="of hypopneas typed as hypopneas. Their definition needs oxygen." size={84} />
      </div>
    </div>
  </Frame>
);

const PosBar = ({ v, color }: { v: number; color: string }) => (
  <div style={{ width: 440, display: 'flex', alignItems: 'center', gap: 14 }}>
    <div className="ae-growx" style={{ width: (290 * v) / 100, height: 26, background: color }} />
    <div style={{ fontSize: 32, fontWeight: 700, color, ...num }}>{v.toFixed(1)}%</div>
  </div>
);

const PosRow = ({ name, d }: { name: string; d: number[] }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: 118, borderBottom: `1px solid ${C.rule}` }}>
    <div style={{ width: 360, fontSize: 36, fontWeight: 700 }}>{name}</div>
    <PosBar v={d[0]} color={C.muted} />
    <PosBar v={d[1]} color="var(--osd-accent)" />
    <PosBar v={d[2]} color={C.nasal} />
  </div>
);

const PositionVis: Page = () => (
  <Frame
    part={5}
    title="The nose is easiest to see when it matters most"
    line="Three quarters of all events happen while the patient is on their back, and that is when the camera sees the nostrils best."
    src="Body position from the sleep study's position sensor, 261 nights · Table 8 of the paper"
  >
    <div style={{ width: 1680 }}>
      <div style={{ display: 'flex', fontSize: 25, fontWeight: 700, height: 58, borderBottom: `2px solid ${C.ink}`, alignItems: 'center' }}>
        <div style={{ width: 360 }}>Sleeping position</div>
        <div style={{ width: 440, color: C.soft }}>Share of sleep time</div>
        <div style={{ width: 440, color: 'var(--osd-accent)' }}>Share of all events</div>
        <div style={{ width: 440, color: C.nasal }}>Nostrils in view</div>
      </div>
      <PosRow name="On the back" d={D.pos.supine} />
      <PosRow name="On the left side" d={D.pos.left} />
      <PosRow name="On the right side" d={D.pos.right} />
    </div>
  </Frame>
);

const ByVisibility: Page = () => (
  <Frame
    part={5}
    title="Airflow helps even when the nose is hidden half the night"
    line="The error falls in all four groups. A strong signal that is there part of the time still adds to a weaker one that is always there."
    src="Index error in events an hour, lower is better. Nights grouped by the share of sleep with nostrils in view · Table 5 of the paper"
  >
    <div style={{ display: 'flex', gap: 34, marginBottom: 14 }}>
      <Key color={C.chest} label="chest motion only" />
      <Key color={C.cam} label="nasal airflow + chest motion" />
    </div>
    <PairBars
      w={1700}
      labelW={520}
      max={16}
      ticks={[0, 4, 8, 12, 16]}
      colors={[C.chest, C.cam]}
      fmt={(v) => v.toFixed(2)}
      rows={D.vis.map((g) => ({ label: `Nostrils in view ${g.g}`, sub: `${g.n} nights`, a: g.T, b: g.NT }))}
    />
  </Frame>
);

const ExtrasPage: Page = () => (
  <Frame
    part={5}
    title="The same video also gives sleep time and body position"
    line="Some people have apnea mostly on their back. They are worth finding, because the treatment can be as simple as not sleeping that way."
    src="Left: video sleep time against the lab's, Figure 9. Position and positional apnea: Tables 10 and 11 of the paper."
  >
    <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
      <Fig src={tstFig} w={900} h={420} pad={14} />
      <div style={{ width: 740 }}>
        <Steps>
          <Step>
            <Point n="46.6 min" nw={290} title="mean error in sleep time" />
          </Step>
          <Step>
            <Point n="94.7%" nw={290} title="of frames given the right body position" />
          </Step>
          <Step>
            <Point n="87.3%" nw={290} title="of positional-apnea patients found" color={C.cam}>
              Overall accuracy 74.2%, against 79.0% with wired sensors.
            </Point>
          </Step>
        </Steps>
        <div style={{ borderTop: `1px solid ${C.rule}` }} />
      </div>
    </div>
  </Frame>
);

const TempPage: Page = () => (
  <Frame
    part={5}
    title="Room temperature from 24 to 33 °C made little difference"
    line="Breathing-rate error stayed near 1 breath a minute. This was a small test: five healthy people taking one-hour naps."
    src="Camera breathing rate against a chest belt, at 24, 27 and 33 °C · Figure 10 of the paper"
  >
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Fig src={envTemp} w={1700} h={585} />
    </div>
  </Frame>
);

const Limits: Page = () => (
  <Frame part={5} title="What we have not shown yet" src="Section 6 of the paper">
    <div>
      <Steps>
        <Step>
          <Point pad={16} n="1" nw={70} title="It was a sleep lab, and staff placed the camera" color="var(--osd-accent)">
            We have not tested people setting it up at home, other rooms, or a partner in the bed.
          </Point>
        </Step>
        <Step>
          <Point pad={16} n="2" nw={70} title="A single night's index can be far off" color="var(--osd-accent)">
            The 95% range is about 25 events an hour either way, which matters most near the lines between bands.
          </Point>
        </Step>
        <Step>
          <Point pad={16} n="3" nw={70} title="Hypopneas need oxygen" color="var(--osd-accent)">
            Without an oximeter we type 65% of them correctly.
          </Point>
        </Step>
        <Step>
          <Point pad={16} n="4" nw={70} title="We saw very few central apneas" color="var(--osd-accent)">
            525 of 45,256 events. That is too few to train or judge a model that tells central from obstructive.
          </Point>
        </Step>
      </Steps>
      <div style={{ borderTop: `1px solid ${C.rule}` }} />
    </div>
  </Frame>
);

const NextPage: Page = () => (
  <Frame part={5} title="What we are doing next" line="The aim is a sleep test people can run in their own bedroom, with at most a clip on one finger.">
    <div>
      <Steps>
        <Step>
          <Point n="1" nw={70} title="Nights at home" color={C.cam}>
            Several nights per person, with a home sleep test kit worn alongside as the reference.
          </Point>
        </Step>
        <Step>
          <Point n="2" nw={70} title="Checks while it records" color={C.cam}>
            Tell the user when the camera is badly placed, the nose is out of view, or the signal is poor.
          </Point>
        </Step>
        <Step>
          <Point n="3" nw={70} title="Oxygen from a wearable" color={C.cam}>
            See whether a watch or a ring can supply the oximetry that brought us level with the wired sensors.
          </Point>
        </Step>
      </Steps>
      <div style={{ borderTop: `1px solid ${C.rule}` }} />
    </div>
  </Frame>
);

// ---------------------------------------------------------------- pages built around the real clips

const Cover: Page = () => (
  <div style={{ ...fill, background: C.night, color: DK.text }}>
    <style>{CSS}</style>
    <div style={{ position: 'absolute', right: 0, top: 0, width: 1440, height: 1080 }}>
      <img src={gNight} alt="" style={{ width: 1440, height: 1080, display: 'block', imageRendering: 'pixelated' }} />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${C.night} 0%, rgba(13,8,32,0.82) 26%, rgba(13,8,32,0) 60%)` }} />
    </div>
    <div style={{ position: 'absolute', left: 110, top: 190, width: 900 }}>
      <div style={{ fontSize: 26, letterSpacing: '0.18em', color: DK.warm, fontWeight: 600 }}>SLEEP APNEA, WITHOUT THE WIRES</div>
      <h1 style={{ fontFamily: serif, fontSize: 'var(--osd-size-hero)', lineHeight: 1.02, margin: '24px 0 30px', fontWeight: 700 }}>ApneaEye</h1>
      <p style={{ fontSize: 44, lineHeight: 1.3, margin: 0, color: '#d9d2ea', maxWidth: 800 }}>Reading breath at the nose and the chest with one thermal camera</p>
      <div style={{ marginTop: 120, fontSize: 34, fontWeight: 600 }}>Nipun Batra, IIT Gandhinagar</div>
      <div style={{ marginTop: 14, fontSize: 26, lineHeight: 1.45, color: '#a69fbd', maxWidth: 820 }}>
        with Ayush Shrivastava, Parv Thacker, Rishiraj Adhikary, Saksham Bhutani, Saurabh Mittal and Mayank Goel
      </div>
      <div style={{ marginTop: 10, fontSize: 26, color: '#a69fbd' }}>arXiv:2611.39743</div>
    </div>
  </div>
);

const Opening: Page = () => (
  <Frame dark part={0} title="Now watch this person for a few seconds" src="Thermal video from the study, 256 × 192 pixels, at real speed">
    <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
      <Gif src={gNight} w={920} h={690} />
      <div style={{ width: 700 }}>
        <p style={{ fontFamily: serif, fontSize: 62, lineHeight: 1.18, fontWeight: 700, margin: 0 }}>A patient asleep in a hospital sleep lab, seen by a thermal camera.</p>
        <p style={{ fontSize: 34, lineHeight: 1.45, color: DK.soft, marginTop: 40 }}>
          Every wire you can see belongs to the hospital's test. Our camera is on a stand at the foot of the bed.
        </p>
      </div>
    </div>
  </Frame>
);

const Ask: Page = () => (
  <div style={{ ...fill, background: C.night, color: DK.text }}>
    <style>{CSS}</style>
    <div style={{ position: 'absolute', left: 110, right: 110, top: 300 }}>
      <p className="ae-fade" style={{ fontFamily: serif, fontSize: 170, lineHeight: 1.05, fontWeight: 700, margin: 0 }}>
        Are they breathing?
      </p>
      <p style={{ fontSize: 42, lineHeight: 1.4, color: DK.soft, marginTop: 60, maxWidth: 1350 }}>
        A sleep lab answers that with sensors on the nose, the chest and a finger. We wanted to answer it unobtrusively, with nothing attached to the person.
      </p>
    </div>
    <PageNo light />
  </div>
);

const SECS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const HoldBreath: Page = () => (
  <div style={{ ...fill, background: C.night, color: DK.text }}>
    <style>{CSS}</style>
    <div style={{ position: 'absolute', left: 110, right: 110, top: 190 }}>
      <p style={{ fontFamily: serif, fontSize: 120, lineHeight: 1.08, fontWeight: 700, margin: 0 }}>Hold your breath with me for ten seconds.</p>
      <div style={{ display: 'flex', gap: 0, marginTop: 90, width: 1700 }}>
        {SECS.map((k) => (
          <div key={k} className="ae-on" style={{ width: 170, fontFamily: serif, fontSize: 84, fontWeight: 700, color: DK.warm, animationDelay: `${k}s`, ...num }}>
            {k}
          </div>
        ))}
      </div>
      <div style={{ width: 1700, height: 10, background: DK.rule, borderRadius: 5, marginTop: 20, overflow: 'hidden' }}>
        <div className="ae-fill" style={{ width: '100%', height: '100%', background: DK.warm }} />
      </div>
      <Steps>
        <Step>
          <p style={{ fontSize: 44, lineHeight: 1.4, color: DK.soft, marginTop: 80, maxWidth: 1500 }}>
            Ten seconds without air is one event. The patients in our study had 29 of them an hour, on average, all night.
          </p>
        </Step>
      </Steps>
    </div>
    <PageNo light />
  </div>
);

const Term = ({ word, color = C.ink, children }: { word: string; color?: string; children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 50, padding: '34px 0', borderTop: `1px solid ${C.rule}` }}>
    <div style={{ width: 560, flexShrink: 0, fontFamily: serif, fontSize: 76, fontWeight: 700, lineHeight: 1, color }}>{word}</div>
    <div style={{ fontSize: 40, lineHeight: 1.35 }}>{children}</div>
  </div>
);

const WhatIs: Page = () => (
  <Frame part={1} title="Sleep apnea: breathing keeps stopping while you sleep" src="Definitions: American Academy of Sleep Medicine (AASM)">
    <div>
      <Steps>
        <Step>
          <Term word="Apnea" color="var(--osd-accent)">
            Breathing stops for ten seconds or more.
          </Term>
        </Step>
        <Step>
          <Term word="Hypopnea">Breathing turns shallow for ten seconds or more, and blood oxygen dips.</Term>
        </Step>
        <Step>
          <Term word="Obstructive">The common kind. The throat relaxes and closes, and the chest keeps trying to pull air in.</Term>
        </Step>
      </Steps>
      <div style={{ borderTop: `1px solid ${C.rule}` }} />
    </div>
  </Frame>
);

const HowOften: Page = () => (
  <Frame
    part={1}
    title="For our patients this was the whole night"
    line="Severe apnea starts at 30 events an hour. 98 of our 261 patients were above that line."
    src="261 patients referred to the sleep clinic at AIIMS New Delhi · Table 3 of the paper"
  >
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <Steps>
        <Step>
          <Stat n="29" label="events an hour, on average. That is one every two minutes." color="var(--osd-accent)" size={190} w={520} />
        </Step>
        <Step>
          <Stat n="113" label="events an hour on the worst night we recorded" size={190} w={520} />
        </Step>
        <Step>
          <Stat n="7.7 h" label="the length of an average night in the study" size={190} w={520} />
        </Step>
      </Steps>
    </div>
  </Frame>
);

const WhyCare: Page = () => (
  <Frame
    part={1}
    title="It does damage well beyond a bad night's sleep"
    line="So finding it matters. The question is how."
    src="As summarised in the paper's introduction (Parish, 2009)"
  >
    <div>
      <p style={{ fontSize: 40, color: C.soft, margin: '0 0 30px' }}>Sleep apnea is linked to disease of the</p>
      <Steps>
        <Step>
          <Term word="heart" color="var(--osd-accent)">
            cardiovascular consequences
          </Term>
        </Step>
        <Step>
          <Term word="metabolism">metabolic consequences</Term>
        </Step>
        <Step>
          <Term word="mind">cognitive consequences</Term>
        </Step>
      </Steps>
      <div style={{ borderTop: `1px solid ${C.rule}` }} />
    </div>
  </Frame>
);

const Undiagnosed: Page = () => (
  <div style={{ ...fill, background: C.night, color: DK.text }}>
    <style>{CSS}</style>
    <div style={{ position: 'absolute', left: 110, right: 110, top: 150 }}>
      <div className="ae-fade" style={{ fontFamily: serif, fontSize: 420, lineHeight: 1, fontWeight: 700, color: DK.warm, ...num }}>80%</div>
      <p style={{ fontFamily: serif, fontSize: 84, lineHeight: 1.15, fontWeight: 700, margin: '10px 0 0', maxWidth: 1500 }}>of the people who have it have never been diagnosed.</p>
      <p style={{ fontSize: 40, color: DK.soft, marginTop: 44 }}>The reason is the test.</p>
    </div>
    <div style={{ position: 'absolute', left: 110, bottom: 16, fontSize: 20, color: DK.muted }}>As cited in the paper's introduction</div>
    <PageNo light />
  </div>
);

const Lane = ({ top, color, label }: { top: number; color: string; label: string }) => (
  <div style={{ position: 'absolute', left: 28, top, fontSize: 30, fontWeight: 700, color }}>{label}</div>
);

const Swatch = ({ color, label }: { color: string; label: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 22, fontSize: 36, padding: '14px 0' }}>
    <div style={{ width: 44, height: 44, borderRadius: 4, background: color }} />
    {label}
  </div>
);

const BandGif: Page = () => (
  <Frame
    dark
    part={2}
    title="A sleeping patient, with only the breathing left in"
    src="Our processing of one study recording: every pixel filtered to keep only changes at 0.1 to 0.7 Hz, the range of breathing"
  >
    <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
      <Gif src={gBand} w={920} h={690} />
      <div style={{ width: 700 }}>
        <Swatch color="#3c96ff" label="cooler than a moment ago" />
        <Swatch color="#ff8c28" label="warmer than a moment ago" />
        <p style={{ fontFamily: serif, fontSize: 50, lineHeight: 1.22, fontWeight: 700, margin: '50px 0 0' }}>What is left is the breath.</p>
        <p style={{ fontSize: 33, lineHeight: 1.45, color: DK.soft, marginTop: 26 }}>
          You can see it under the nose, where the hospital's sensor tube sits, and in the folds of the shirt as the chest moves.
        </p>
      </div>
    </div>
  </Frame>
);

const ChestGif: Page = () => (
  <Frame
    dark
    part={2}
    title="The chest rises and falls, and the camera sees that too"
    line={`A patient from the study. Count the waves: about ${real.rate.chest.toFixed(0)} breaths a minute.`}
    src="Our processing: Farnebäck dense optical flow, as in Section 4.2.3 of the paper. Arrows enlarged to be visible."
  >
    <Gif src={gChest} w={1700} h={567} />
    <div style={{ display: 'flex', fontSize: 28, lineHeight: 1.35, color: DK.soft, marginTop: 18 }}>
      <div style={{ width: 800 }}>Arrows: which way the pixels in the chest box are moving.</div>
      <div style={{ color: DK.chest }}>How much they move. That is breathing effort.</div>
    </div>
  </Frame>
);

const PatientLive: Page = () => (
  <Frame
    dark
    part={2}
    title="Nose and chest together, on a patient with apnea"
    line="That is two of the doctor's three signals. The third is blood oxygen, and I will come back to it."
    src="A patient at AIIMS New Delhi: one point at the nose and three on the chest, from our early processing"
  >
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Vid src={tPatient} poster={pPatient} w={1380} h={690} />
    </div>
  </Frame>
);

const VolNose: Page = () => (
  <Frame
    part={2}
    title="First, one of us lying still"
    line="The green box sits on the nostrils. The curve is the average brightness inside it, and each wave is one breath."
    src="A volunteer at IIT Gandhinagar, recorded while we were building the system"
  >
    <Vid src={tNose} poster={pNose} w={1700} h={510} />
  </Frame>
);

const VolChest: Page = () => (
  <Frame
    part={2}
    title="The chest of the same person"
    line="This curve is how far the chest and belly move. It is the camera's version of the elastic belts."
    src="The same volunteer at IIT Gandhinagar. Movement measured with optical flow."
  >
    <Vid src={tChest} poster={pChest} w={1700} h={510} />
  </Frame>
);

const CameraPhotos: Page = () => (
  <Frame
    part={2}
    title="All of this comes from a camera this small"
    line="256 × 192 pixels, 25 frames a second. It records the heat a body gives off, so a dark bedroom is fine."
    src="Topdon TC001 thermal camera and a Raspberry Pi · Section 4.1.2 and Figure 2a of the paper"
  >
    <div style={{ display: 'flex', gap: 40, justifyContent: 'center' }}>
      <div>
        <Photo src={hardware} w={760} h={600} />
        <Cap>The camera (blue), the small computer that records from it, and a reference breathing belt</Cap>
      </div>
      <div>
        <Photo src={bedside} w={900} h={600} />
        <Cap>On a stand at the foot of the bed</Cap>
      </div>
    </div>
  </Frame>
);

const Positions: Page = () => (
  <Frame
    part={5}
    title="The same person in three sleeping positions"
    line="On the back, the nostrils face the camera. On either side they are partly hidden."
    src="A volunteer at IIT Gandhinagar, thermal video"
  >
    <Vid src={tPositions} poster={pPositions} w={1700} h={425} />
  </Frame>
);

const NightsGif: Page = () => (
  <Frame dark part={3} title="261 patients, one night each" src="Four of the patients, at real speed. Numbers: Table 3 of the paper.">
    <div style={{ display: 'flex', gap: 90, alignItems: 'center' }}>
      <Gif src={gNights} w={920} h={690} />
      <div style={{ width: 690, display: 'flex', flexDirection: 'column', gap: 46 }}>
        <DStat n="2,006.8 hours" label="of thermal video, with the hospital's test running alongside" size={92} />
        <DStat n="45,256" label="breathing events marked by sleep physicians" color={DK.warm} size={92} />
        <div style={{ fontSize: 30, lineHeight: 1.45, color: DK.soft }}>138 men and 123 women, aged 18 to 76. These are clinic patients, so 230 of the 261 have apnea.</div>
      </div>
    </div>
  </Frame>
);

const TurnGif: Page = () => (
  <Frame
    dark
    part={4}
    title="And nobody sleeps still"
    line="When the nose is out of view the system says so, and leans on the chest for that stretch."
    src="One minute of a study night, played four times faster. Shares of sleep time: Table 8 of the paper."
  >
    <div style={{ display: 'flex', gap: 90, alignItems: 'center' }}>
      <Gif src={gTurn} w={880} h={660} />
      <div style={{ width: 700, display: 'flex', flexDirection: 'column', gap: 60 }}>
        <DStat n="75.3%" label="of sleep time, we could see the nostrils" color={DK.nasal} size={130} />
        <DStat n="97.6%" label="of sleep time, we could see the chest" color={DK.chest} size={130} />
      </div>
    </div>
  </Frame>
);

const StepCol = ({ n, title, text, children }: { n: number; title: string; text: string; children: ReactNode }) => (
  <div style={{ width: 392 }}>
    <div style={{ width: 392, height: 294, borderRadius: 'var(--osd-radius)', overflow: 'hidden', background: C.night, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 26 }}>
      <div style={{ fontFamily: serif, fontSize: 60, fontWeight: 700, color: 'var(--osd-accent)', lineHeight: 1 }}>{n}</div>
      <div style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
    </div>
    <div style={{ fontSize: 29, lineHeight: 1.4, color: C.soft, marginTop: 12 }}>{text}</div>
  </div>
);

const FourSteps: Page = () => (
  <Frame part={4} title="The whole system in four steps" src="Pictures: the system figure and Figure 2d of the paper, a volunteer's nostril signal, and the AASM severity bands">
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <Steps>
        <Step>
          <StepCol n={1} title="Find" text="Locate the nostrils and the chest in every frame.">
            <img src={archA} alt="" style={{ width: 392, height: 294, objectFit: 'contain', background: C.white, display: 'block' }} />
          </StepCol>
        </Step>
        <Step>
          <StepCol n={2} title="Read" text="Turn each one into a signal: airflow and effort.">
            <Clip src={tNose} poster={pNose} style={{ width: 392, height: 294, objectFit: 'cover', objectPosition: '100% 50%' }} />
          </StepCol>
        </Step>
        <Step>
          <StepCol n={3} title="Mark" text="For every second, decide if an event is under way.">
            <img src={heroD} alt="" style={{ width: 392, height: 294, objectFit: 'cover', objectPosition: '35% 60%', background: C.white, display: 'block' }} />
          </StepCol>
        </Step>
        <Step>
          <StepCol n={4} title="Count" text="Events per hour of sleep, and the severity band.">
            <div style={{ display: 'flex', width: 392, height: 294 }}>
              {SEV.map((c) => (
                <div key={c} style={{ flex: 1, background: c }} />
              ))}
            </div>
          </StepCol>
        </Step>
      </Steps>
    </div>
  </Frame>
);

const RRBig: Page = () => (
  <Frame
    part={5}
    title="First check: does it follow real breathing?"
    line="Each is the median of the absolute error. A few windows miss badly, so the mean absolute errors are larger: 1.96 and 2.19."
    src="Breaths per minute over 30 s windows, 261 nights, sleep without events · Table 6 of the paper"
  >
    <div style={{ display: 'flex', gap: 120 }}>
      <Steps>
        <Step>
          <Stat n="0.15" label="breaths a minute: median absolute error of the nose signal, against the sensor under the nose" color={C.nasal} size={200} w={760} />
        </Step>
        <Step>
          <Stat n="0.29" label="breaths a minute: median absolute error of the chest signal, against the belt around the chest" color={C.chest} size={200} w={760} />
        </Step>
      </Steps>
    </div>
  </Frame>
);

const Summary: Page = () => (
  <Frame part={0} title="What I would like you to remember">
    <div>
      <Steps>
        <Step>
          <Point n="2 signals" nw={380} title="One thermal camera reads airflow at the nose and effort at the chest">
            Those are the two breathing signals a sleep physician scores with.
          </Point>
        </Step>
        <Step>
          <Point n="261 nights" nw={380} title="It holds up on real patients, against the full hospital test">
            93.3% of nights land within one severity band.
          </Point>
        </Step>
        <Step>
          <Point n="6.8 vs 6.9" nw={380} title="With a clip on one finger, it is level with the wired sensors" color={C.cam}>
            Index error in events an hour.
          </Point>
        </Step>
      </Steps>
      <div style={{ borderTop: `1px solid ${C.rule}` }} />
    </div>
  </Frame>
);

const Name = ({ name, org }: { name: string; org: string }) => (
  <div style={{ width: 400, height: 92 }}>
    <div style={{ fontSize: 32, fontWeight: 700 }}>{name}</div>
    <div style={{ fontSize: 24, color: '#a69fbd', marginTop: 4 }}>{org}</div>
  </div>
);

const Thanks: Page = () => (
  <div style={{ ...fill, background: C.night, color: DK.text }}>
    <style>{CSS}</style>
    <div style={{ position: 'absolute', right: 110, top: 150 }}>
      <Gif src={gNight} w={720} h={540} />
      <div style={{ fontSize: 24, color: DK.muted, marginTop: 14 }}>A patient during a study night, seen by the thermal camera</div>
    </div>
    <div style={{ position: 'absolute', left: 110, top: 150, width: 860 }}>
      <div style={{ fontSize: 26, letterSpacing: '0.18em', color: DK.warm, fontWeight: 600 }}>THANK YOU</div>
      <h1 style={{ fontFamily: serif, fontSize: 104, lineHeight: 1.05, margin: '20px 0 24px', fontWeight: 700 }}>Questions?</h1>
      <div style={{ fontSize: 40, fontWeight: 700, color: DK.warm }}>arxiv.org/abs/2611.39743</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 40px', marginTop: 70 }}>
        <Name name="Ayush Shrivastava" org="IIT Gandhinagar" />
        <Name name="Parv Thacker" org="IIT Gandhinagar" />
        <Name name="Rishiraj Adhikary" org="University of Cambridge" />
        <Name name="Saksham Bhutani" org="Carnegie Mellon University" />
        <Name name="Saurabh Mittal" org="AIIMS New Delhi" />
        <Name name="Mayank Goel" org="Carnegie Mellon University" />
        <Name name="Nipun Batra" org="IIT Gandhinagar" />
      </div>
    </div>
  </div>
);

const C1: Page = () => <Chapter n={1} q="What is sleep apnea, and why do most people never find out?" sub="What happens, why it matters, and the test that stands in the way." />;
const C2: Page = () => <Chapter n={2} q="How can a camera see someone breathe?" sub="It cannot see air. It sees the nostrils change temperature, and it sees the chest move." />;
const C3: Page = () => <Chapter n={3} q="Where did we try it?" sub="For a year, in the sleep lab at AIIMS New Delhi, right beside the real test." />;
const C4: Page = () => <Chapter n={4} q="How does a night of video become a diagnosis?" sub="Four steps, and two things that make them hard." />;
const C5: Page = () => <Chapter n={5} q="So, does it work?" sub="We compare with the sleep physicians' scoring on all 261 nights. Each night is tested by a model that never saw that patient." />;

const BackupPage: Page = () => (
  <div style={fill}>
    <style>{CSS}</style>
    <div style={{ position: 'absolute', left: 110, top: 380 }}>
      <div style={{ fontSize: 26, letterSpacing: '0.18em', color: 'var(--osd-accent)', fontWeight: 600 }}>FOR QUESTIONS</div>
      <h1 style={{ fontFamily: serif, fontSize: 120, lineHeight: 1.05, margin: '20px 0 30px', fontWeight: 700 }}>Backup slides</h1>
      <p style={{ fontSize: 36, color: C.soft, margin: 0 }}>The scoring rules, the method in detail, and the full tables.</p>
    </div>
    <PageNo />
  </div>
);

// ---------------------------------------------------------------- the deck, with speaker notes

const deck: [Page, string][] = [
  [Cover, 'The picture is moving: it is the real clip. Name the team: Ayush and Parv did most of the work, AIIMS ran the sleep lab, Mayank and Saksham are at CMU, and Rishiraj is now at Cambridge.'],
  [C1, ''],
  [HoldBreath, 'Do it with them. The numbers light up one a second. Breathe out loudly at ten, then click for the line underneath. 29 is the mean index in our cohort (29.4).'],
  [AirwayOpen, 'Let the picture play. The arrows are air going in. Say: this is all of us right now. Next page is the same view, so keep your eyes on the tongue.'],
  [AirwayBlocked, 'Same view, and the tongue has dropped back. The red arrow is the tongue falling, the blue arrows are air bouncing back. One click per sentence. This cycle is what repeats 29 times an hour in our patients.'],
  [WhatIs, 'One click per word. The first two are the AASM definitions. The third is the plain description of an obstructive event: effort continues, air does not move. There is also central apnea, where the brain stops sending the signal, and it is rare in our data.'],
  [HowOften, 'One click per number. Median index is 22, range 0.3 to 113. I can add in words that the sleeper half wakes, gasps and remembers nothing, but that is general clinical description, not our finding.'],
  [WhyCare, 'Keep to "linked to". That is the wording in our introduction and I should not claim more.'],
  [Burden, 'Benjafield 2019, adults aged 30 to 69. 425 of 936 is 45%.'],
  [Undiagnosed, 'Pause on the number. Then: why? Next slide.'],
  [PSGPage, 'Just let them look. The next three pages go through the sensors one group at a time. Faces are blurred as in the paper.'],
  [SensHead, 'Same photo, three pages, top to bottom. One click per sensor. These tell the doctor sleep from wake and the sleep stage. Arousals come back later when we talk about hypopneas.'],
  [SensBreath, 'These two are the heart of apnea scoring. Thermistor and cannula both sit under the nose. The belts measure effort, which is how we later tell obstructive from central.'],
  [SensBlood, 'Oxygen lags the breath by some seconds. ECG is recorded by the system used at AIIMS (SOMNO HD) though it is not labelled in the photo. End on the line: this is what we want to replace with a camera.'],
  [India, 'Both numbers are as cited in our paper. 400,000 is just the division.'],
  [Opening, 'This is the turn in the talk. Say nothing for five seconds. Then point at the dark band on the chest (the recorder) and the loop under the nose (the cannula tube).'],
  [Ask, 'Ask the room. Most will say yes, because the chest moves. Hold that thought for the obstructive apnea slide.'],
  [ThreeSignals, 'One click each. PSG records much more. EEG matters here too: an arousal can confirm a hypopnea, so a complete scoring uses it. Our camera cannot see arousals.'],
  [RealOA, 'This is the picture I most want people to remember. Go back to the question from the start: the chest was moving. Here the chest is moving too, and no air is getting in.'],
  [RealHyp, 'A hypopnea needs airflow down by 30% for ten seconds and an oxygen drop of 3%. The camera cannot see oxygen, which is why this matters later.'],
  [AHI, 'The four counts add to 261.'],
  [Modalities, 'Seven rows show at once, the last click adds ours. The ApneaApp quote is in our related work section, check the wording before reading it out.'],
  [Gap, 'Read it and move on.'],
  [C2, ''],
  [InhaleExhalePage, 'The dark patch at the nostrils on the left is cool air going in. Rishiraj used the same effect in JoulesEye to estimate energy spent during exercise.'],
  [VolNose, 'This clip and the next are from our early days: a lab member, awake, lying still, no hospital sensors on the face. It is the cleanest view of the effect.'],
  [VolChest, 'Same person, same recording.'],
  [BandGif, 'This one gets a reaction, so give it time. Be straight about it: the bright bands are the cannula tube under the nose and edges of clothing moving with the chest. That is movement with the breath, not nostril temperature. The volunteer clip two slides back is the clean view of the temperature effect.'],
  [ChestGif, 'The arrows are real flow vectors, scaled up a lot. The true movement is a small fraction of a pixel per frame.'],
  [PatientLive, 'Let it play through once. The boxes here were placed by an early version of the pipeline. Nothing is attached to the patient to get these four traces.'],
  [CameraPhotos, 'The camera is at the foot of the bed, looking up the body. Videos are saved in ten-minute pieces by a Raspberry Pi 5 whose clock is synchronised with the PSG machine. Our earlier slides put the camera at about Rs 30,000. That figure is not in the paper, so say it only if asked.'],
  [C3, ''],
  [LabPage, 'Ethics approval at both institutions and written consent from every participant. Junior physicians scored, a senior physician reviewed. September 2025 to September 2026.'],
  [NightsGif, '316 enrolled, 261 kept. The 55 we dropped: 23 with the face in view under 30% of the night, 15 with recording problems, 11 on CPAP, 6 who slept under two hours. Mean night 7.69 hours.'],
  [ScalePage, 'ApneaApp had 37 patients. Scebba and colleagues had 30 healthy volunteers lying on their backs, with two cameras. Real patients turn over, pull up blankets, and have events no volunteer can act out.'],
  [C4, ''],
  [FourSteps, 'One click per step. Do not explain the networks here. The detector is RT-DETR, the event model is a small 1D U-Net, and both are in the backup slides.'],
  [TinyPage, 'Both pictures are real, from the volunteer clip. The green box was drawn when the clip was made. In patients the hospital cannula sits right under the nostrils, which makes this harder still.'],
  [TurnGif, 'This is one minute at four times speed. When there was no nostril detection, a manual review of 119 frames found the face hidden in 42%, partly visible in 38% and fully visible in 20%. Median visibility per night is 80.9%.'],
  [SegReal, 'This is straight from the paper. Grey bands are the physician, black bars are ours. Point out that our bars start a little early and end a little late.'],
  [C5, ''],
  [RRBig, 'One click per number. Within 2 breaths a minute in 80% of windows for the nose and 78% for the chest. RMSE is 4.27 and 4.42.'],
  [NasalHelps, 'One click per row. Nasal alone: error 11.4, exact band 60.0%.'],
  [SeverityCM, 'The diagonal of this figure sums to 164 of 261, which is 62.8%, while the table says 62.1%. Check with Ayush and Parv which run each comes from, and do not quote a total from this slide until that is settled.'],
  [AgreementPage, 'Limits of agreement are −25.8 to +25.5. Say it plainly. This is the main weakness for diagnosing one person from one night.'],
  [VsContact, 'This separates sensing from modelling: same network, same labels, different sensors. The labels are noisy too, since scoring a whole night is tiring work.'],
  [Spo2Page, 'The oximeter here is the one from the PSG machine, not a consumer device. That is the next experiment.'],
  [Positions, 'Give it a few seconds. Then go to the table: the back is where most events happen.'],
  [PositionVis, 'This is why losing the nose a quarter of the time hurts less than you would expect.'],
  [ExtrasPage, 'Positional apnea follows Cartwright: index of 5 or more, and at least twice as high on the back. 138 nights had enough sleep in both positions. Position accuracy is ConvNeXt-Tiny.'],
  [Limits, 'One click each. Say these without hedging.'],
  [NextPage, 'One click each.'],
  [Summary, 'One click per line, then go to questions.'],
  [Thanks, ''],
  [BackupPage, ''],
  [Rules, 'Central apnea: the brain does not send the signal to breathe, so effort stops too.'],
  [Funnel, '23 + 15 + 11 + 6 = 55.'],
  [DataNumbers, 'Heights 143 to 188 cm if anyone asks.'],
  [EventMix, 'Hypopnea here uses the 3% desaturation rule. Mixed apneas start central and end obstructive.'],
  [PipelinePage, 'The full system figure, for anyone who asks how the blocks connect.'],
  [TwoStage, 'We compared six detectors. RT-DETR-L had the best nostril recall and mAP. Nostrils are scored at IoU 0.25 and the chest at 0.5.'],
  [IouPage, 'The numbers are simple counting: 48 shared pixels out of 60 covered, and so on.'],
  [Readout, 'The target is the 5 second RMS envelope of the nasal pressure, divided by its median over the night. Three folds, grouped by patient.'],
  [WindowPage, 'Short windows split one event in two. Long windows merge several. Either way the count is wrong.'],
  [SegModel, 'Training: class-weighted cross-entropy on 600 second windows. A prediction matches a physician event when they overlap with IoU of at least 0.3.'],
  [CameraPage, 'The full camera specification.'],
  [RRPage, 'RMSE is 4.27 and 4.42.'],
  [FullTable, 'Two rows to remember: 9.7 with nothing on the body, 6.8 with a finger oximeter.'],
  [EventLevel, 'The counts in the left figure are seconds, not events. 86% of normal seconds are correctly left alone.'],
  [ByVisibility, 'The 50 to 70% group gains the most, from 15.75 to 12.08.'],
  [TempPage, 'Errors were 1.02, 1.06 and 1.10 breaths a minute.'],
];

export const meta: SlideMeta = {
  title: 'ApneaEye: sleep apnea monitoring with one thermal camera',
  createdAt: '2026-12-06T08:21:01.972Z',
};

export const notes: (string | undefined)[] = deck.map((d) => d[1] || undefined);

export default deck.map((d) => d[0]) satisfies Page[];
