import { AnimatePresence, motion } from 'framer-motion'
import { SPONGE_JASNY, SPONGE_KAKAO } from '../data/konfigurator'

// Rysunek tortu do konfiguratora (SVG). Wszystko liczone z parametrów,
// zmiany są animowane: piętra spadają z góry, dodatki pojawiają się i znikają,
// a „kamera” przybliża mały tort, żeby nie ginął w pustej scenie.

const W = 420
const PLATE_Y = 392
const TIER_H = 78
const SPRING = { type: 'spring', stiffness: 260, damping: 20 }

function tierGeometry(count) {
  const bottom = Math.min(150 + count * 40, 310)
  const step = count > 1 ? Math.min(56, (bottom - 110) / (count - 1)) : 0
  return Array.from({ length: count }, (_, i) => {
    const w = bottom - i * step
    return { w, x: W / 2 - w / 2, y: PLATE_Y - (i + 1) * TIER_H }
  })
}

// Kapiąca polewa wzdłuż górnej krawędzi piętra
function dripPath({ x, y, w }) {
  const n = Math.max(5, Math.round(w / 28))
  const seg = w / n
  const lengths = [18, 30, 14, 26, 20, 34, 16, 24]
  let d = `M ${x} ${y + 6} `
  for (let i = 0; i < n; i++) {
    const sx = x + i * seg
    const len = lengths[i % lengths.length]
    d += `L ${sx + seg * 0.25} ${y + 6} `
    d += `C ${sx + seg * 0.25} ${y + len}, ${sx + seg * 0.75} ${y + len}, ${sx + seg * 0.75} ${y + 6} `
  }
  d += `L ${x + w} ${y + 6} L ${x + w} ${y} L ${x} ${y} Z`
  return d
}

function Flower({ cx, cy, r = 9, color = '#f7b6c8', center = '#f5d36b' }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map(a => (
        <circle
          key={a}
          cx={cx + Math.cos((a * Math.PI) / 180) * r * 0.72}
          cy={cy + Math.sin((a * Math.PI) / 180) * r * 0.72}
          r={r * 0.62}
          fill={color}
        />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.38} fill={center} />
    </g>
  )
}

function Strawberry({ cx, cy }) {
  return (
    <g>
      <path d={`M ${cx - 8} ${cy - 4} Q ${cx} ${cy + 16} ${cx + 8} ${cy - 4} Q ${cx} ${cy - 9} ${cx - 8} ${cy - 4} Z`} fill="#e2384f" />
      <path d={`M ${cx - 6} ${cy - 6} L ${cx} ${cy - 2} L ${cx + 6} ${cy - 6} L ${cx} ${cy - 10} Z`} fill="#4f9a4a" />
      <circle cx={cx - 2} cy={cy + 1} r="0.9" fill="#ffd6a0" />
      <circle cx={cx + 3} cy={cy + 3} r="0.9" fill="#ffd6a0" />
    </g>
  )
}

// Przekrój piętra: biszkopt / krem A / biszkopt / krem B / biszkopt
function Slice({ t, para, shade }) {
  const [a, b = a] = para
  const cutW = t.w * 0.24
  const cutX = t.x + t.w - cutW
  const layer = (TIER_H - 8) / 5
  const sponge = a.cocoa || b.cocoa ? SPONGE_KAKAO : SPONGE_JASNY
  const fills = [sponge, a.cream, sponge, b.cream, sponge]
  return (
    <g className="cake-slice">
      <rect x={cutX} y={t.y + 4} width={cutW} height={TIER_H - 4} fill={shade} />
      {fills.map((fill, k) => (
        <rect key={k} x={cutX + 3} y={t.y + 6 + k * layer} width={cutW - 6} height={layer} fill={fill} className="cake-fill" />
      ))}
      {[
        [1, a],
        [3, b],
      ].map(([k, f]) =>
        f.dots
          ? [0.22, 0.5, 0.78].map(x => (
              <circle key={`${k}-${x}`} cx={cutX + cutW * x} cy={t.y + 6 + k * layer + layer / 2} r="2.6" fill={f.dots} />
            ))
          : null,
      )}
    </g>
  )
}

const fade = {
  initial: { opacity: 0, scale: 0.6 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.6 },
  transition: SPRING,
}

export default function CakePreview({ pietra, kolor, pary, dodatki, napis, swieczki }) {
  const tiers = tierGeometry(pietra)
  const top = tiers[tiers.length - 1]
  const has = id => dodatki.includes(id)
  const dripColor = kolor.id === 'czekolada' ? '#fbf4ea' : '#5b3a29'
  const bottom = tiers[0]

  // „Kamera”: ile miejsca zajmuje tort z dekoracjami i jak bardzo można go przybliżyć.
  const above =
    has('napis') && napis ? 100 : has('figurka') || swieczki ? 62 : has('kwiaty') || has('owoce') ? 22 : 12
  const contentH = PLATE_Y + 26 - (top.y - above)
  const zoom = Math.max(1, Math.min(420 / contentH, 390 / (bottom.w + 70), 1.5))
  // dół tortu (cień patery) zostaje na miejscu, całość podnosimy tak, by stała w środku sceny
  const free = 480 - contentH * zoom
  const lift = Math.min(0, 440 - free * 0.38 - (PLATE_Y + 34))

  return (
    <svg
      viewBox={`0 -40 ${W} 480`}
      className="cake-svg"
      role="img"
      aria-label={`Podgląd tortu: ${pietra} ${pietra === 1 ? 'piętro' : 'piętra'}, kolor ${kolor.label}, smaki: ${pary.map(p => p.map(f => f.label).join(' i ')).join('; ')}`}
    >
      <defs>
        <linearGradient id="cake-side" x1="0" x2="1">
          <stop offset="0" stopColor={kolor.shade} />
          <stop offset="0.25" stopColor={kolor.hex} />
          <stop offset="0.7" stopColor={kolor.hex} />
          <stop offset="1" stopColor={kolor.shade} />
        </linearGradient>
        <linearGradient id="gold" x1="0" x2="1">
          <stop offset="0" stopColor="#b8893b" />
          <stop offset="0.5" stopColor="#f3d98b" />
          <stop offset="1" stopColor="#b8893b" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#fff2a8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff2a8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <motion.g
        initial={false}
        animate={{ scale: zoom, y: lift }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        style={{ originX: 0.5, originY: 1 }}
      >
        {/* patera */}
        <ellipse cx={W / 2} cy={PLATE_Y + 22} rx={185} ry={12} fill="#3d2b1f" opacity="0.08" />
        <path
          d={`M ${W / 2 - 40} ${PLATE_Y + 8} L ${W / 2 - 26} ${PLATE_Y + 20} L ${W / 2 + 26} ${PLATE_Y + 20} L ${W / 2 + 40} ${PLATE_Y + 8} Z`}
          fill="#e9dfe6"
        />
        <ellipse cx={W / 2} cy={PLATE_Y + 4} rx={175} ry={10} fill="#f6eef3" stroke="#e4d6de" />

        <AnimatePresence initial={false}>
          {tiers.map((t, i) => (
            <motion.g
              key={`tier-${i}`}
              initial={{ opacity: 0, y: -90 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -60 }}
              transition={{ ...SPRING, delay: i * 0.04 }}
            >
              <rect x={t.x} y={t.y} width={t.w} height={TIER_H} rx="10" fill="url(#cake-side)" className="cake-fill" />
              <ellipse cx={W / 2} cy={t.y + 2} rx={t.w / 2} ry="7" fill={kolor.hex} className="cake-fill" />
              {has('zloto') && (
                <>
                  <rect x={t.x} y={t.y + TIER_H - 9} width={t.w} height="5" fill="url(#gold)" />
                  {Array.from({ length: Math.round(t.w / 26) }, (_, k) => (
                    <circle key={k} cx={t.x + 13 + k * 26} cy={t.y + TIER_H / 2 - 4} r="2.2" fill="#d9b25c" />
                  ))}
                </>
              )}
              <Slice t={t} para={pary[i] || pary[0]} shade={kolor.shade} />
              {has('drip') && <path d={dripPath(t)} fill={dripColor} />}
            </motion.g>
          ))}
        </AnimatePresence>

        {/* dodatki */}
        <AnimatePresence>
          {has('kwiaty') && (
            <motion.g key="kwiaty" {...fade} style={{ transformOrigin: `${W / 2}px ${top.y}px` }}>
              {tiers.slice(0, -1).map((t, i) => (
                <g key={i}>
                  <Flower cx={tiers[i + 1].x + 4} cy={t.y + 2} r={10} />
                  <Flower cx={tiers[i + 1].x + 20} cy={t.y - 2} r={7} color="#fff" />
                  <Flower cx={tiers[i + 1].x - 10} cy={t.y + 8} r={7} color="#e9a6d6" />
                </g>
              ))}
              <Flower cx={top.x + top.w - 22} cy={top.y - 4} r={11} />
              <Flower cx={top.x + top.w - 40} cy={top.y} r={7} color="#fff" />
              <Flower cx={bottom.x + 18} cy={PLATE_Y - 6} r={9} color="#e9a6d6" />
            </motion.g>
          )}
          {has('owoce') && (
            <motion.g key="owoce" {...fade} style={{ transformOrigin: `${W / 2}px ${top.y}px` }}>
              <Strawberry cx={top.x + 22} cy={top.y - 2} />
              <Strawberry cx={top.x + 40} cy={top.y + 1} />
              <circle cx={top.x + 58} cy={top.y} r="4.5" fill="#3b3f8f" />
              <circle cx={top.x + 66} cy={top.y + 2} r="4" fill="#3b3f8f" />
              <circle cx={top.x + 31} cy={top.y + 4} r="3.5" fill="#c8243e" />
            </motion.g>
          )}
          {has('figurka') && (
            <motion.text
              key="figurka"
              {...fade}
              x={W / 2 + (has('napis') ? 48 : 0)}
              y={top.y - 6}
              textAnchor="middle"
              fontSize="46"
              style={{ transformOrigin: `${W / 2}px ${top.y}px` }}
            >
              🦄
            </motion.text>
          )}
          {swieczki && !has('figurka') && (
            <motion.g key="swieczki" {...fade} style={{ transformOrigin: `${W / 2}px ${top.y}px` }}>
              {[-26, 0, 26].map(dx => (
                <g key={dx}>
                  <rect x={W / 2 + dx - 3.5} y={top.y - 34} width="7" height="32" rx="2" fill="#fff" stroke="#f4a7b9" />
                  <path
                    d={`M ${W / 2 + dx - 3.5} ${top.y - 28} l 7 -5 M ${W / 2 + dx - 3.5} ${top.y - 18} l 7 -5`}
                    stroke="#f4a7b9"
                    strokeWidth="2"
                  />
                  <circle cx={W / 2 + dx} cy={top.y - 44} r="12" fill="url(#glow)" className="flame-glow" />
                  <path
                    className="flame"
                    d={`M ${W / 2 + dx} ${top.y - 52} C ${W / 2 + dx + 6} ${top.y - 44}, ${W / 2 + dx + 4} ${top.y - 37}, ${W / 2 + dx} ${top.y - 37} C ${W / 2 + dx - 4} ${top.y - 37}, ${W / 2 + dx - 6} ${top.y - 44}, ${W / 2 + dx} ${top.y - 52} Z`}
                    fill="#ffb238"
                    style={{ transformOrigin: `${W / 2 + dx}px ${top.y - 37}px` }}
                  />
                </g>
              ))}
            </motion.g>
          )}
          {has('napis') && napis && (
            <motion.g key="napis" {...fade} style={{ transformOrigin: `${W / 2}px ${top.y}px` }}>
              <line x1={W / 2 - 40} y1={top.y - 4} x2={W / 2 - 40} y2={top.y - 70} stroke="#c9a24d" strokeWidth="2.5" strokeLinecap="round" />
              <line x1={W / 2 + 40} y1={top.y - 4} x2={W / 2 + 40} y2={top.y - 70} stroke="#c9a24d" strokeWidth="2.5" strokeLinecap="round" />
              <text
                x={W / 2}
                y={top.y - 72}
                textAnchor="middle"
                fontFamily="'Playfair Display', serif"
                fontStyle="italic"
                fontWeight="700"
                fontSize={napis.length > 14 ? 20 : 26}
                fill="#b8893b"
                stroke="#fff"
                strokeWidth="4"
                paintOrder="stroke"
              >
                {napis}
              </text>
            </motion.g>
          )}
        </AnimatePresence>
      </motion.g>
    </svg>
  )
}
