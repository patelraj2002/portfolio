import type { ReactNode } from 'react'
import { motion } from 'motion/react'

// Drawn covers for every project: shapes and labels from the project's own
// description only, no names, figures or data from anyone's systems.

const FG = '#efece5'
const DIM = 'rgb(239 236 229 / 0.14)'
const MUTE = 'rgb(239 236 229 / 0.5)'

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** One looping SMIL animation, left out when the reader prefers less motion. */
function Anim(props: { attributeName: string; values: string; dur: string; begin?: string }) {
  if (reduced()) return null
  return <animate {...props} repeatCount="indefinite" />
}
function Travel({ path, dur, begin, r = 3, fill }: { path: string; dur: string; begin?: string; r?: number; fill: string }) {
  if (reduced()) return null
  return (
    <circle r={r} fill={fill}>
      <animateMotion path={path} dur={dur} begin={begin} repeatCount="indefinite" />
    </circle>
  )
}

const Mono = ({ x, y, children, fill = MUTE, size = 11, anchor = 'start' as const }: { x: number; y: number; children: ReactNode; fill?: string; size?: number; anchor?: 'start' | 'middle' | 'end' }) => (
  <text x={x} y={y} fill={fill} fontSize={size} letterSpacing="1.2" textAnchor={anchor} className="font-mono uppercase">
    {children}
  </text>
)
const Serif = ({ x, y, children, fill = FG, size = 22, anchor = 'start' as const }: { x: number; y: number; children: ReactNode; fill?: string; size?: number; anchor?: 'start' | 'middle' | 'end' }) => (
  <text x={x} y={y} fill={fill} fontSize={size} fontStyle="italic" textAnchor={anchor} className="font-serif">
    {children}
  </text>
)
const Pill = ({ x, y, w, label, fill = 'rgb(239 236 229 / 0.06)', color = FG, h = 28 }: { x: number; y: number; w: number; label: string; fill?: string; color?: string; h?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} stroke={DIM} />
    <text x={x + w / 2} y={y + h / 2 + 4} fill={color} fontSize="11" textAnchor="middle" className="font-mono">
      {label}
    </text>
  </g>
)
const Lines = ({ x, y, w, n = 2, fill = MUTE }: { x: number; y: number; w: number; n?: number; fill?: string }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <rect key={i} x={x} y={y + i * 11} width={w * (i === n - 1 ? 0.6 : 1)} height="5" rx="2.5" fill={fill} opacity={i ? 0.45 : 0.8} />
    ))}
  </g>
)
const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`

/* ------------------------------------------------------------------ arts */

function Revenue({ ac }: { ac: string }) {
  const agents = ['White-space', 'Migration', 'Deal fit', 'Champion', 'Economics', 'Next action', 'Expansion']
  const dims = ['Fit', 'Pain', 'Intent', 'Access', 'Deal health', 'Confidence', 'Win prob.']
  const y = (i: number) => 74 + i * 42
  return (
    <>
      {agents.map((a, i) => (
        <g key={a}>
          <path d={curve(150, y(i), 250, 200)} fill="none" stroke={FG} strokeOpacity="0.22" />
          <Travel path={curve(150, y(i), 250, 200)} dur="2.6s" begin={`${i * 0.37}s`} fill={FG} r={2.4} />
          <Pill x={24} y={y(i) - 14} w={126} label={a} />
          <circle cx={38} cy={y(i)} r="3.5" fill={ac} />
        </g>
      ))}
      <rect x={250} y={140} width={110} height={120} rx="16" fill="rgb(239 236 229 / 0.05)" stroke={DIM} strokeDasharray="4 4" />
      <Mono x={305} y={166} anchor="middle" size={9}>Evidence</Mono>
      {['extract', 'cite', 'version'].map((t, i) => (
        <Serif key={t} x={305} y={194 + i * 22} anchor="middle" size={17}>{t}</Serif>
      ))}
      <path d="M360 200 H 390" stroke={ac} strokeWidth="2" />
      <rect x={390} y={140} width={110} height={120} rx="16" fill={ac} />
      <Mono x={445} y={166} anchor="middle" size={9} fill="rgb(255 255 255 / 0.75)">Scoring</Mono>
      <Serif x={445} y={204} anchor="middle" size={16}>deterministic</Serif>
      <Mono x={445} y={234} anchor="middle" size={9} fill="rgb(255 255 255 / 0.75)">same in → same out</Mono>
      {dims.map((d, i) => (
        <g key={d}>
          <path d={curve(500, 200, 548, y(i))} fill="none" stroke={FG} strokeOpacity="0.22" />
          <Travel path={curve(500, 200, 548, y(i))} dur="2.6s" begin={`${0.4 + i * 0.37}s`} fill={ac} r={2.4} />
          <circle cx={552} cy={y(i)} r="3" fill={ac} />
          <text x={560} y={y(i) + 4} fill={FG} fontSize="11" className="font-mono">{d}</text>
        </g>
      ))}
    </>
  )
}

function Hr({ ac }: { ac: string }) {
  const xs = [96, 208, 320, 432, 544]
  return (
    <>
      <rect x={250} y={36} width={140} height={44} rx="22" fill={ac} />
      <Serif x={320} y={64} anchor="middle" size={20}>router</Serif>
      {xs.map((x, i) => (
        <g key={x}>
          <path d={curve(320, 80, x, 150)} fill="none" stroke={FG} strokeOpacity="0.25" transform="" />
          <Travel path={`M320 80 C 320 120, ${x} 110, ${x} 150`} dur="2.2s" begin={`${i * 0.4}s`} fill={ac} r={2.6} />
          <rect x={x - 44} y={150} width={88} height={34} rx="10" fill="rgb(239 236 229 / 0.06)" stroke={DIM} />
          <Mono x={x} y={171} anchor="middle" size={9} fill={FG}>{`agent ${i + 1}`}</Mono>
          {Array.from({ length: 16 }, (_, k) => {
            const cx = x - 33 + (k % 4) * 22
            const cy = 214 + Math.floor(k / 4) * 22
            return (
              <g key={k}>
                <line x1={x} y1={184} x2={cx} y2={cy} stroke={FG} strokeOpacity="0.06" />
                <rect x={cx - 6} y={cy - 6} width="12" height="12" rx="3" fill={FG} fillOpacity="0.12">
                  <Anim attributeName="fill-opacity" values="0.12;0.75;0.12" dur="3.2s" begin={`${(i * 16 + k) * 0.041}s`} />
                </rect>
              </g>
            )
          })}
        </g>
      ))}
      <Mono x={24} y={372}>80+ tools · 350+ HR APIs</Mono>
      <Mono x={616} y={372} anchor="end" fill={ac}>95% intent accuracy</Mono>
    </>
  )
}

function Hire({ ac }: { ac: string }) {
  const bars = 36
  return (
    <>
      {['speech to text', 'LLM', 'text to speech'].map((s, i) => (
        <g key={s}>
          <Pill x={92 + i * 168} y={36} w={128} label={s} fill={i === 1 ? ac : undefined} />
          {i < 2 && <text x={232 + i * 168} y={55} fill={MUTE} fontSize="14" textAnchor="middle">→</text>}
        </g>
      ))}
      {Array.from({ length: bars }, (_, i) => {
        const h = 16 + Math.abs(Math.sin(i * 1.7)) * 64
        const x = 320 - (bars * 12) / 2 + i * 12
        return (
          <rect key={i} x={x} y={140 - h / 2} width="6" height={h} rx="3" fill={i % 7 === 3 ? FG : ac}>
            <Anim attributeName="height" values={`${h * 0.35};${h};${h * 0.5};${h * 0.85};${h * 0.35}`} dur="1.6s" begin={`${i * 0.05}s`} />
            <Anim attributeName="y" values={`${140 - h * 0.175};${140 - h / 2};${140 - h * 0.25};${140 - h * 0.425};${140 - h * 0.175}`} dur="1.6s" begin={`${i * 0.05}s`} />
          </rect>
        )
      })}
      {[
        { who: 'AI interviewer', x: 120, y: 210 },
        { who: 'Candidate', x: 300, y: 262, me: true },
        { who: 'AI interviewer', x: 120, y: 314 },
      ].map((t, i) => (
        <motion.g key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.35 }}>
          <rect x={t.x} y={t.y} width="220" height="46" rx="14" fill={t.me ? FG : 'rgb(239 236 229 / 0.07)'} stroke={t.me ? 'none' : DIM} />
          <Mono x={t.x + 14} y={t.y + 17} size={8} fill={t.me ? '#151413' : MUTE}>{t.who}</Mono>
          <Lines x={t.x + 14} y={t.y + 25} w={170} n={1} fill={t.me ? '#151413' : FG} />
        </motion.g>
      ))}
      <Mono x={320} y={384} anchor="middle" size={9}>interruptions · turn-taking · multilingual</Mono>
    </>
  )
}

function Analytics({ ac }: { ac: string }) {
  const steps = ['orchestrator', 'data engineer', 'data scientist', 'synthesiser']
  return (
    <>
      <rect x={24} y={30} width={360} height={44} rx="22" fill="rgb(239 236 229 / 0.07)" stroke={DIM} />
      <Serif x={44} y={58} size={18}>ask in plain English…</Serif>
      <rect x={364} y={40} width="2" height="24" fill={ac}>
        <Anim attributeName="opacity" values="1;0;1" dur="1s" />
      </rect>
      {steps.map((s, i) => (
        <g key={s}>
          <Pill x={24 + i * 150} y={104} w={130} label={s} fill={i === 3 ? ac : undefined} />
          {i < 3 && <path d={`M${154 + i * 150} 118 H ${174 + i * 150}`} stroke={MUTE} />}
        </g>
      ))}
      <Travel path="M90 118 H 540" dur="3s" fill={ac} r={3} />
      <Mono x={24} y={176}>schema · 70+ tables</Mono>
      {Array.from({ length: 70 }, (_, k) => (
        <rect key={k} x={24 + (k % 10) * 26} y={190 + Math.floor(k / 10) * 24} width="20" height="16" rx="3" fill={FG} fillOpacity="0.08" stroke={DIM}>
          {[3, 17, 26, 44, 58].includes(k) && <Anim attributeName="fill" values={`${FG};${ac};${FG}`} dur="3s" begin={`${(k % 5) * 0.4}s`} />}
        </rect>
      ))}
      <rect x={320} y={176} width={296} height={196} rx="16" fill="rgb(239 236 229 / 0.05)" stroke={DIM} />
      <Mono x={340} y={202} size={9}>answer</Mono>
      {[60, 96, 74, 130, 112, 150].map((h, i) => (
        <motion.rect
          key={i}
          x={344 + i * 42}
          width="26"
          rx="4"
          fill={i === 5 ? ac : FG}
          fillOpacity={i === 5 ? 1 : 0.35}
          initial={{ height: 0, y: 352 }}
          animate={{ height: h, y: 352 - h }}
          transition={{ delay: 0.4 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </>
  )
}

function Radar({ ac }: { ac: string }) {
  const flags = ['Legal', 'Security', 'Payment', 'Compliance', 'Complaint']
  const spots = [[250, 92], [290, 220], [170, 300], [86, 190], [140, 96]]
  return (
    <>
      <defs>
        <linearGradient id="radar-sweep" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={ac} stopOpacity="0" />
          <stop offset="1" stopColor={ac} stopOpacity="0.75" />
        </linearGradient>
      </defs>
      {[50, 100, 150].map((r) => (
        <circle key={r} cx={190} cy={200} r={r} fill="none" stroke={FG} strokeOpacity="0.14" />
      ))}
      <path d="M190 40 V360 M30 200 H350" stroke={FG} strokeOpacity="0.07" />
      <g>
        <path d="M190 200 L190 50 A150 150 0 0 1 296 94 Z" fill="url(#radar-sweep)" />
        {!reduced() && <animateTransform attributeName="transform" type="rotate" from="0 190 200" to="360 190 200" dur="4s" repeatCount="indefinite" />}
      </g>
      {flags.map((f, i) => (
        <g key={f}>
          <rect x={spots[i][0] - 40} y={spots[i][1] - 11} width="80" height="22" rx="11" fill={FG} />
          <circle cx={spots[i][0] - 28} cy={spots[i][1]} r="3" fill={ac}>
            <Anim attributeName="opacity" values="1;0.2;1" dur="1.6s" begin={`${i * 0.3}s`} />
          </circle>
          <text x={spots[i][0] + 6} y={spots[i][1] + 4} fill="#151413" fontSize="9" textAnchor="middle" className="font-mono uppercase">{f}</text>
        </g>
      ))}
      {['Urgent', 'Brief', 'Reply draft'].map((t, i) => (
        <motion.g key={t} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.15 }}>
          <rect x={390} y={92 + i * 76} width={226} height={60} rx="14" fill="rgb(239 236 229 / 0.06)" stroke={DIM} />
          <Mono x={408} y={116 + i * 76} size={9} fill={i === 0 ? ac : MUTE}>{t}</Mono>
          <Lines x={408} y={126 + i * 76} w={180} />
        </motion.g>
      ))}
    </>
  )
}

function Calling({ ac }: { ac: string }) {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={150} cy={200} r="40" fill="none" stroke={ac} strokeWidth="2" opacity="0">
          <Anim attributeName="r" values="40;130" dur="2.4s" begin={`${i * 0.8}s`} />
          <Anim attributeName="opacity" values="0.7;0" dur="2.4s" begin={`${i * 0.8}s`} />
        </circle>
      ))}
      <circle cx={150} cy={200} r="44" fill={ac} />
      <path d="M134 184 c4 -6 10 -6 13 0 l3 7 c1 3 0 5 -2 7 l-3 3 c3 6 8 11 14 14 l3 -3 c2 -2 4 -3 7 -2 l7 3 c6 3 6 9 0 13 c-6 5 -14 6 -22 2 c-12 -6 -22 -16 -28 -28 c-4 -8 -3 -16 2 -22 z" fill={FG} />
      <Pill x={84} y={290} w={64} label="in" />
      <Pill x={154} y={290} w={64} label="out" fill={ac} />
      <rect x={330} y={60} width={286} height={280} rx="18" fill="rgb(239 236 229 / 0.05)" stroke={DIM} />
      <Mono x={350} y={88} size={9}>calendar</Mono>
      {['M', 'T', 'W', 'T', 'F'].map((d, i) => (
        <Mono key={i} x={378 + i * 50} y={114} anchor="middle" size={9}>{d}</Mono>
      ))}
      {Array.from({ length: 25 }, (_, k) => {
        const col = k % 5
        const row = Math.floor(k / 5)
        const booked = k === 12
        return (
          <rect key={k} x={356 + col * 50} y={126 + row * 40} width="44" height="32" rx="6" fill={booked ? ac : FG} fillOpacity={booked ? 1 : [3, 8, 19].includes(k) ? 0.22 : 0.06}>
            {booked && <Anim attributeName="fill-opacity" values="0.2;1;1;1" dur="3s" />}
          </rect>
        )
      })}
      <Mono x={24} y={372}>real-time audio · multi-turn</Mono>
    </>
  )
}

function Support({ ac }: { ac: string }) {
  return (
    <>
      <rect x={150} y={30} width={340} height={340} rx="22" fill="rgb(239 236 229 / 0.05)" stroke={DIM} />
      <circle cx={178} cy={58} r="8" fill={ac} />
      <Mono x={196} y={62} size={9} fill={FG}>support</Mono>
      <path d="M450 50 h10 a4 4 0 0 1 4 4 v8 h-18 v-8 a4 4 0 0 1 4 -4 z M449 50 v-4 a6 6 0 0 1 12 0 v4" fill="none" stroke={MUTE} strokeWidth="1.5" />
      <line x1={150} y1={80} x2={490} y2={80} stroke={DIM} />
      {[
        { y: 100, me: true, w: 180 },
        { y: 150, who: 'AI · from your docs', w: 230 },
        { y: 220, me: true, w: 150 },
        { y: 270, who: 'human agent', w: 230, human: true },
      ].map((b, i) => (
        <motion.g key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.3 }}>
          <rect x={b.me ? 470 - b.w : 170} y={b.y} width={b.w} height={b.who ? 52 : 36} rx="14" fill={b.me ? FG : b.human ? ac : 'rgb(239 236 229 / 0.08)'} />
          {b.who && <Mono x={186} y={b.y + 18} size={8} fill={b.human ? 'rgb(255 255 255 / 0.8)' : MUTE}>{b.who}</Mono>}
          <Lines x={b.me ? 484 - b.w : 186} y={b.who ? b.y + 28 : b.y + 12} w={b.w - 40} n={b.who ? 2 : 1} fill={b.me ? '#151413' : FG} />
        </motion.g>
      ))}
      <g>
        <line x1={170} y1={210} x2={470} y2={210} stroke={ac} strokeDasharray="3 5" />
        <rect x={268} y={200} width={104} height={20} rx="10" fill="#111113" stroke={ac} />
        <Mono x={320} y={214} anchor="middle" size={8} fill={ac}>handover</Mono>
      </g>
      <Mono x={24} y={372}>RAG · live handover · end-to-end encrypted</Mono>
    </>
  )
}

function Oryva({ ac }: { ac: string }) {
  const zones = ['Accessories', 'Top', 'Bottom', 'Footwear']
  const notes = ['Colour', 'Fit', 'Style', 'Occasion', 'Quality']
  return (
    <>
      <rect x={130} y={34} width={380} height={332} rx="24" fill="#fbfaf7" />
      <Serif x={158} y={84} fill="#151413" size={30}>
        Dressed <tspan fill={ac}>with intent.</tspan>
      </Serif>
      <circle cx={210} cy={176} r="46" fill="none" stroke="#151413" strokeOpacity="0.08" strokeWidth="9" />
      <motion.circle
        cx={210}
        cy={176}
        r="46"
        fill="none"
        stroke={ac}
        strokeWidth="9"
        strokeLinecap="round"
        transform="rotate(-90 210 176)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 0.8 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <text x={210} y={180} fill="#8d8980" fontSize="9" letterSpacing="1" textAnchor="middle" className="font-mono">SCORE /100</text>
      {zones.map((z, i) => (
        <g key={z}>
          <rect x={286 + (i % 2) * 104} y={134 + Math.floor(i / 2) * 46} width="96" height="34" rx="9" fill="none" stroke="#151413" strokeOpacity="0.12" />
          <text x={334 + (i % 2) * 104} y={155 + Math.floor(i / 2) * 46} fill="#151413" fontSize="9" textAnchor="middle" letterSpacing="1" className="font-mono uppercase">{z}</text>
        </g>
      ))}
      {notes.map((n, i) => (
        <g key={n}>
          <rect x={158 + i * 68} y={252} width="60" height="24" rx="12" fill="#151413" fillOpacity="0.06" />
          <text x={188 + i * 68} y={268} fill="#151413" fontSize="10" textAnchor="middle" className="font-sans">{n}</text>
        </g>
      ))}
      <line x1={158} y1={300} x2={482} y2={300} stroke="#151413" strokeOpacity="0.1" />
      <Serif x={158} y={336} fill={ac} size={22}>one thing to fix first →</Serif>
    </>
  )
}

function Marketing({ ac }: { ac: string }) {
  const steps = [
    { t: 'abandoned checkout', x: 70 },
    { t: 'enrich lead', x: 230 },
    { t: 'CRM follow-up', x: 390 },
    { t: 'content agent', x: 550 },
  ]
  return (
    <>
      <path d="M70 170 H 550" stroke={FG} strokeOpacity="0.2" strokeDasharray="4 6" />
      {[0, 1, 2].map((i) => (
        <Travel key={i} path="M70 170 H 550" dur="3.6s" begin={`${i * 1.2}s`} fill={ac} r={4} />
      ))}
      {steps.map((s, i) => (
        <g key={s.t}>
          <circle cx={s.x} cy={170} r="34" fill={i === 3 ? ac : '#18181a'} stroke={i === 3 ? 'none' : DIM} />
          <Mono x={s.x} y={230} anchor="middle" size={9} fill={FG}>{s.t}</Mono>
        </g>
      ))}
      {/* cart */}
      <path d="M54 158 h6 l6 20 h18 l5 -14 h-26" fill="none" stroke={FG} strokeWidth="2" strokeLinejoin="round" />
      <circle cx={70} cy={184} r="2.5" fill={FG} />
      <circle cx={82} cy={184} r="2.5" fill={FG} />
      {/* person */}
      <circle cx={230} cy={162} r="7" fill="none" stroke={FG} strokeWidth="2" />
      <path d="M216 186 a14 12 0 0 1 28 0" fill="none" stroke={FG} strokeWidth="2" />
      {/* mail */}
      <rect x={374} y={158} width="32" height="22" rx="3" fill="none" stroke={FG} strokeWidth="2" />
      <path d="M374 160 l16 11 l16 -11" fill="none" stroke={FG} strokeWidth="2" />
      {/* spark */}
      <path d="M550 152 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 l12 -4 z" fill={FG} />
      <rect x={110} y={270} width={420} height={92} rx="16" fill="rgb(239 236 229 / 0.05)" stroke={DIM} />
      <Mono x={130} y={296} size={9}>follow-up draft</Mono>
      <Lines x={130} y={308} w={300} n={3} />
      <rect x={452} y={312} width="58" height="26" rx="13" fill={ac} />
      <Mono x={481} y={329} anchor="middle" size={9} fill="#fff">send</Mono>
    </>
  )
}

function FinDocs({ ac }: { ac: string }) {
  const bins = ['statements', 'invoices', 'reports']
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${70 + i * 8} ${70 + i * 10}) rotate(${-8 + i * 4})`}>
          <rect width="120" height="150" rx="8" fill={i === 4 ? FG : '#1d1d20'} stroke={DIM} />
          <Lines x={16} y={22} w={88} n={4} fill={i === 4 ? '#151413' : FG} />
          <rect x="16" y="80" width="88" height="40" rx="4" fill={i === 4 ? ac : FG} fillOpacity={i === 4 ? 0.9 : 0.08} />
        </g>
      ))}
      <Mono x={70} y={300}>50,000+ docs / month</Mono>
      {bins.map((b, i) => (
        <g key={b}>
          <path d={curve(250, 160, 420, 92 + i * 80)} fill="none" stroke={FG} strokeOpacity="0.2" />
          <Travel path={curve(250, 160, 420, 92 + i * 80)} dur="2.4s" begin={`${i * 0.6}s`} fill={ac} r={3} />
          <rect x={420} y={70 + i * 80} width={196} height={46} rx="12" fill="rgb(239 236 229 / 0.06)" stroke={DIM} />
          <Mono x={440} y={98 + i * 80} size={10} fill={FG}>{b}</Mono>
        </g>
      ))}
      <rect x={250} y={318} width={366} height={44} rx="22" fill="rgb(239 236 229 / 0.07)" stroke={DIM} />
      <circle cx={274} cy={338} r="7" fill="none" stroke={MUTE} strokeWidth="2" />
      <path d="M279 343 l6 6" stroke={MUTE} strokeWidth="2" />
      <Lines x={294} y={337} w={190} n={1} />
      <rect x={530} y={326} width="74" height="28" rx="14" fill={ac} />
      <Mono x={567} y={344} anchor="middle" size={9} fill="#fff">&lt; 1 s</Mono>
      <Mono x={616} y={300} anchor="end" fill={ac}>90% accuracy</Mono>
    </>
  )
}

function Anomaly({ ac }: { ac: string }) {
  return (
    <>
      <Mono x={24} y={44}>conveyor · 1,000+ products / hour</Mono>
      <path d="M24 150 H 616" stroke={FG} strokeOpacity="0.18" strokeWidth="2" />
      <g>
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={-76 + i * 100} y={96} width="56" height="54" rx="8" fill={i === 4 ? ac : FG} fillOpacity={i === 4 ? 0.9 : 0.14} stroke={DIM} />
        ))}
        {!reduced() && <animateTransform attributeName="transform" type="translate" from="0 0" to="100 0" dur="1.6s" repeatCount="indefinite" />}
      </g>
      <Mono x={24} y={208}>reconstruction error</Mono>
      {Array.from({ length: 12 * 5 }, (_, k) => {
        const c = k % 12
        const r = Math.floor(k / 12)
        const hot = Math.max(0, 1 - Math.hypot(c - 8, r - 2) / 3)
        return <rect key={k} x={24 + c * 30} y={222 + r * 28} width="26" height="24" rx="4" fill={hot > 0.2 ? ac : FG} fillOpacity={hot > 0.2 ? 0.3 + hot * 0.7 : 0.07} />
      })}
      <rect x={420} y={222} width={196} height={136} rx="14" fill="rgb(239 236 229 / 0.05)" stroke={DIM} />
      <Mono x={440} y={248} size={9} fill={ac}>alert</Mono>
      <Serif x={440} y={284} size={22}>defect found</Serif>
      <Lines x={440} y={304} w={150} n={2} />
    </>
  )
}

function Neural({ ac }: { ac: string }) {
  const layers = [6, 9, 9, 6, 2]
  return (
    <>
      <rect x={30} y={90} width={170} height={220} rx="14" fill="#1d1d20" stroke={DIM} />
      <ellipse cx={115} cy={200} rx="60" ry="80" fill="none" stroke={FG} strokeOpacity="0.3" />
      <ellipse cx={95} cy={190} rx="22" ry="40" fill={FG} fillOpacity="0.08" />
      <ellipse cx={137} cy={190} rx="22" ry="40" fill={FG} fillOpacity="0.08" />
      <rect x={30} y={90} width={170} height="3" fill={ac} opacity="0.8">
        <Anim attributeName="y" values="90;307;90" dur="3s" />
      </rect>
      {layers.map((n, li) => {
        const x = 260 + li * 80
        return Array.from({ length: n }, (_, k) => {
          const y = 200 - ((n - 1) * 30) / 2 + k * 30
          return (
            <g key={`${li}-${k}`}>
              {li < layers.length - 1 &&
                Array.from({ length: layers[li + 1] }, (_, j) => (
                  <line key={j} x1={x} y1={y} x2={x + 80} y2={200 - ((layers[li + 1] - 1) * 30) / 2 + j * 30} stroke={FG} strokeOpacity="0.05" />
                ))}
              <circle cx={x} cy={y} r="6" fill={li === 4 && k === 0 ? ac : FG} fillOpacity={li === 4 && k === 0 ? 1 : 0.25}>
                <Anim attributeName="fill-opacity" values="0.25;0.9;0.25" dur="2.4s" begin={`${li * 0.3 + k * 0.05}s`} />
              </circle>
            </g>
          )
        })
      })}
      <Mono x={260} y={360}>ResNet50 · transfer learning</Mono>
      <Mono x={616} y={360} anchor="end" fill={ac}>99% precision</Mono>
    </>
  )
}

function YouTube({ ac }: { ac: string }) {
  return (
    <>
      <rect x={24} y={50} width={280} height={170} rx="14" fill="#1d1d20" stroke={DIM} />
      <path d="M150 112 l36 23 l-36 23 z" fill={ac} />
      <rect x={24} y={232} width={280} height="4" rx="2" fill={FG} fillOpacity="0.15" />
      <rect x={24} y={232} width={120} height="4" rx="2" fill={ac}>
        <Anim attributeName="width" values="0;280" dur="6s" />
      </rect>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={24 + i * 36} y={256} width="30" height="20" rx="4" fill={FG} fillOpacity="0.1" stroke={DIM} />
      ))}
      <Mono x={24} y={304}>transcript chunks → vectors</Mono>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <path d={curve(39 + i * 36, 276, 380, 70 + i * 34)} fill="none" stroke={FG} strokeOpacity="0.08" />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={392} cy={70 + i * 34} r="5" fill={[2, 5].includes(i) ? ac : FG} fillOpacity={[2, 5].includes(i) ? 1 : 0.25} />
      ))}
      <rect x={430} y={120} width={186} height={150} rx="16" fill="rgb(239 236 229 / 0.06)" stroke={DIM} />
      <Mono x={450} y={146} size={9} fill={ac}>ask the video</Mono>
      <Lines x={450} y={160} w={140} n={3} fill={FG} />
      <path d="M396 138 C 412 138, 414 170, 430 170 M396 240 C 412 240, 414 220, 430 220" fill="none" stroke={ac} strokeOpacity="0.6" />
    </>
  )
}

function Stock({ ac }: { ac: string }) {
  const pts = [210, 190, 200, 170, 178, 150, 160, 132, 140, 118, 126, 100, 108, 86]
  const line = pts.map((y, i) => `${i ? 'L' : 'M'}${40 + i * 24} ${y}`).join(' ')
  return (
    <>
      {pts.map((y, i) => {
        const up = i % 3 !== 1
        const h = 16 + ((i * 7) % 18)
        return (
          <g key={i}>
            <line x1={40 + i * 24} y1={y - h} x2={40 + i * 24} y2={y + h} stroke={up ? ac : FG} strokeOpacity={up ? 0.8 : 0.35} />
            <rect x={34 + i * 24} y={y - h / 2} width="12" height={h} rx="2" fill={up ? ac : FG} fillOpacity={up ? 0.85 : 0.3} />
          </g>
        )
      })}
      <motion.path d={line} fill="none" stroke={FG} strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6 }} />
      <Mono x={40} y={290}>5,000+ tickers · multiple financial APIs</Mono>
      <rect x={400} y={60} width={216} height={290} rx="16" fill="#fbfaf7" />
      <Mono x={420} y={88} size={9} fill="#8d8980">AI report</Mono>
      <Serif x={420} y={122} size={24} fill="#151413">Outlook</Serif>
      <Lines x={420} y={140} w={170} n={3} fill="#151413" />
      {['trend', 'risk', 'value'].map((t, i) => (
        <g key={t}>
          <text x={420} y={206 + i * 40} fill="#151413" fontSize="10" className="font-mono uppercase">{t}</text>
          <rect x={480} y={198 + i * 40} width="110" height="8" rx="4" fill="#151413" fillOpacity="0.08" />
          <motion.rect x={480} y={198 + i * 40} height="8" rx="4" fill={ac} initial={{ width: 0 }} animate={{ width: [80, 50, 94][i] }} transition={{ delay: 0.5 + i * 0.15, duration: 0.9 }} />
        </g>
      ))}
    </>
  )
}

function Detection({ ac }: { ac: string }) {
  const boxes = [
    { x: 70, y: 110, w: 90, h: 150, l: 'person' },
    { x: 200, y: 180, w: 130, h: 80, l: 'car' },
    { x: 350, y: 130, w: 60, h: 60, l: 'dog' },
  ]
  return (
    <>
      <rect x={24} y={40} width={420} height={250} rx="14" fill="#1d1d20" stroke={DIM} />
      <path d="M24 250 H 444" stroke={FG} strokeOpacity="0.1" />
      {boxes.map((b, i) => (
        <g key={b.l}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="4" fill="none" stroke={i === 0 ? ac : FG} strokeWidth="2" strokeOpacity={i === 0 ? 1 : 0.6}>
            <Anim attributeName="stroke-opacity" values="0;1;1;1" dur="2.4s" begin={`${i * 0.3}s`} />
          </rect>
          <rect x={b.x} y={b.y - 18} width={b.l.length * 8 + 16} height="16" rx="3" fill={i === 0 ? ac : FG} />
          <text x={b.x + 6} y={b.y - 6} fill={i === 0 ? '#fff' : '#151413'} fontSize="9" className="font-mono">{b.l}</text>
        </g>
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={24 + i * 42.6} y={306} width="38" height="26" rx="4" fill={FG} fillOpacity={[1, 4, 8].includes(i) ? 0.5 : 0.08} stroke={[1, 4, 8].includes(i) ? ac : DIM} />
      ))}
      <Mono x={24} y={360}>key frames · max diversity</Mono>
      <rect x={470} y={40} width={146} height={292} rx="14" fill="rgb(239 236 229 / 0.05)" stroke={DIM} />
      <Mono x={490} y={66} size={9}>frequency</Mono>
      {[['person', 110], ['car', 80], ['dog', 40], ['bike', 26]].map(([l, w], i) => (
        <g key={l as string}>
          <text x={490} y={102 + i * 52} fill={FG} fontSize="10" className="font-mono">{l}</text>
          <motion.rect x={490} y={110 + i * 52} height="10" rx="5" fill={i === 0 ? ac : FG} fillOpacity={i === 0 ? 1 : 0.35} initial={{ width: 0 }} animate={{ width: w as number }} transition={{ delay: 0.4 + i * 0.12, duration: 0.9 }} />
        </g>
      ))}
    </>
  )
}

function Compare({ ac }: { ac: string }) {
  return (
    <>
      {[
        { name: 'YOLOv5n', x: 60, speed: 0.9, acc: 0.6 },
        { name: 'YOLOv5s', x: 340, speed: 0.6, acc: 0.85 },
      ].map((m, i) => (
        <g key={m.name}>
          <rect x={m.x} y={40} width={240} height={250} rx="18" fill="rgb(239 236 229 / 0.05)" stroke={DIM} />
          <Serif x={m.x + 24} y={84} size={28}>{m.name}</Serif>
          {[
            ['speed', m.speed],
            ['accuracy', m.acc],
          ].map(([l, v], k) => (
            <g key={l as string}>
              <Mono x={m.x + 24} y={130 + k * 70} size={9}>{l}</Mono>
              <rect x={m.x + 24} y={142 + k * 70} width="192" height="12" rx="6" fill={FG} fillOpacity="0.08" />
              <motion.rect x={m.x + 24} y={142 + k * 70} height="12" rx="6" fill={k === i ? ac : FG} fillOpacity={k === i ? 1 : 0.4} initial={{ width: 0 }} animate={{ width: 192 * (v as number) }} transition={{ delay: 0.3 + k * 0.2 + i * 0.1, duration: 1 }} />
            </g>
          ))}
        </g>
      ))}
      <text x={320} y={172} fill={MUTE} fontSize="14" textAnchor="middle" className="font-serif" fontStyle="italic">vs</text>
      {/* container */}
      <g transform="translate(250 312)">
        <rect width="140" height="50" rx="10" fill={ac} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={14 + i * 30} y="12" width="22" height="26" rx="3" fill="#fff" fillOpacity="0.35" />
        ))}
      </g>
      <Mono x={24} y={344}>benchmark</Mono>
      <Mono x={616} y={344} anchor="end">containerised deploy</Mono>
    </>
  )
}

/* -------------------------------------------------------------- registry */

const arts: Record<string, { ac: string; Art: (p: { ac: string }) => ReactNode }> = {
  'revenue-agentic-os': { ac: '#6366f1', Art: Revenue },
  'multi-agent-hr-assistant': { ac: '#10b981', Art: Hr },
  'mitoo-hire-ai-voice-interviewer': { ac: '#6366f1', Art: Hire },
  'conversational-data-analytics-engine': { ac: '#38bdf8', Art: Analytics },
  'mitoo-radar-ai-email-radar': { ac: '#6366f1', Art: Radar },
  'ai-calling-agent': { ac: '#f59e0b', Art: Calling },
  'ai-human-support-chat': { ac: '#a78bfa', Art: Support },
  oryva: { ac: '#c2410c', Art: Oryva },
  'ai-revenue-marketing-automation': { ac: '#f43f5e', Art: Marketing },
  'financial-document-intelligence': { ac: '#14b8a6', Art: FinDocs },
  'industrial-anomaly-detection-pipeline': { ac: '#ef4444', Art: Anomaly },
  'neuralblack-medical-diagnostics-ai': { ac: '#22d3ee', Art: Neural },
  'youtube-content-analysis-platform': { ac: '#ef4444', Art: YouTube },
  'ai-powered-stock-analysis-tool': { ac: '#22c55e', Art: Stock },
  'video-detection-summary-engine': { ac: '#eab308', Art: Detection },
  'model-comparison-deployment': { ac: '#3b82f6', Art: Compare },
}

export const hasCover = (slug: string) => slug in arts

/** The drawn picture at the top of a project's page. */
export function Cover({ slug, title }: { slug: string; title: string }) {
  const entry = arts[slug]
  if (!entry) return null
  const { ac, Art } = entry
  return (
    <motion.figure
      className="relative overflow-hidden rounded-xl bg-[#111113] ring-1 ring-line"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(80% 60% at 80% 0%, ${ac}33, transparent 70%)` }}
      />
      <svg role="img" aria-label={`Illustration of ${title}`} viewBox="0 0 640 400" className="relative block h-auto w-full">
        <defs>
          <pattern id={`dots-${slug}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill={FG} fillOpacity="0.06" />
          </pattern>
        </defs>
        <rect width="640" height="400" fill={`url(#dots-${slug})`} />
        <Art ac={ac} />
      </svg>
    </motion.figure>
  )
}
