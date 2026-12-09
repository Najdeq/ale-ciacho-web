import { AnimatePresence, motion } from 'framer-motion'
import { SPONGE_JASNY, SPONGE_KAKAO } from '../data/konfigurator'

// Rysunek tortu do konfiguratora (SVG). Wszystko liczone z parametrów,
// zmiany są animowane: piętra spadają z góry, dekoracje pojawiają się i znikają,
// a „kamera” przybliża mały tort, żeby nie ginął w pustej scenie.

const W = 420
const PLATE_Y = 392
const TIER_H = 78
const SPRING = { type: 'spring', stiffness: 260, damping: 20 }
const GOLD = '#c9a24d'

function tierGeometry(count) {
  const bottom = Math.min(150 + count * 40, 310)
  const step = count > 1 ? Math.min(56, (bottom - 110) / (count - 1)) : 0
  return Array.from({ length: count }, (_, i) => {
    const w = bottom - i * step
    return { w, x: W / 2 - w / 2, y: PLATE_Y - (i + 1) * TIER_H }
  })
}

// Deterministyczny „losowy” rozrzut (ten sam przy każdym renderze)
const rnd = n => {
  const x = Math.sin(n * 12.9898) * 43758.5453
  return x - Math.floor(x)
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

function Flowers({ tiers, top, bottom, colors }) {
  const [a, b, c] = colors
  return (
    <>
      {tiers.slice(0, -1).map((t, i) => (
        <g key={i}>
          <Flower cx={tiers[i + 1].x + 4} cy={t.y + 2} r={10} color={a} />
          <Flower cx={tiers[i + 1].x + 20} cy={t.y - 2} r={7} color={b} />
          <Flower cx={tiers[i + 1].x - 10} cy={t.y + 8} r={7} color={c} />
        </g>
      ))}
      <Flower cx={top.x + top.w - 22} cy={top.y - 4} r={11} color={a} />
      <Flower cx={top.x + top.w - 40} cy={top.y} r={7} color={b} />
      <Flower cx={bottom.x + 18} cy={PLATE_Y - 6} r={9} color={c} />
    </>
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

function Cloud({ cx, cy, s = 1 }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <path
        d="M -20 6 a 8 8 0 0 1 2 -15 a 11 11 0 0 1 20 -4 a 9 9 0 0 1 16 6 a 7 7 0 0 1 2 13 Z"
        fill="#fff"
        stroke="#bcd7ef"
        strokeWidth="1.5"
      />
    </g>
  )
}

function Candles({ cx, y, gap = 22 }) {
  return (
    <g>
      {[-gap, 0, gap].map(dx => (
        <g key={dx}>
          <rect x={cx + dx - 3.5} y={y - 34} width="7" height="32" rx="2" fill="#fff" stroke="#f4a7b9" />
          <path d={`M ${cx + dx - 3.5} ${y - 28} l 7 -5 M ${cx + dx - 3.5} ${y - 18} l 7 -5`} stroke="#f4a7b9" strokeWidth="2" />
          <circle cx={cx + dx} cy={y - 44} r="12" fill="url(#glow)" className="flame-glow" />
          <path
            className="flame"
            d={`M ${cx + dx} ${y - 52} C ${cx + dx + 6} ${y - 44}, ${cx + dx + 4} ${y - 37}, ${cx + dx} ${y - 37} C ${cx + dx - 4} ${y - 37}, ${cx + dx - 6} ${y - 44}, ${cx + dx} ${y - 52} Z`}
            fill="#ffb238"
            style={{ transformOrigin: `${cx + dx}px ${y - 37}px` }}
          />
        </g>
      ))}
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

const SPRINKLES = ['#f06292', '#ffd54f', '#4fc3f7', '#81c784', '#ba68c8', '#ff8a65']
const RAINBOW = ['#f48fb1', '#ffcc80', '#fff59d', '#a5d6a7', '#90caf9', '#ce93d8']

export default function CakePreview({ pietra, kolor, pary, dodatki, napis, cyfra, figurka }) {
  const tiers = tierGeometry(pietra)
  const top = tiers[tiers.length - 1]
  const bottom = tiers[0]
  const has = id => dodatki.includes(id)
  const dripColor = kolor.id === 'czekolada' ? '#fbf4ea' : '#5b3a29'
  const cx = W / 2

  // Rozmieszczenie na wierzchu: środek = cyfra albo krzyżyk (albo świeczki),
  // boki = figurki; świeczki schodzą na bok, gdy środek jest zajęty.
  const centerItem = has('cyfra') && cyfra ? 'cyfra' : has('krzyzyk') ? 'krzyzyk' : null
  const sideEmoji = [
    has('figurka') && figurka,
    has('aniolek') && '👼',
    has('golabek') && '🕊️',
  ].filter(Boolean)
  // świeczki: na środku, a gdy środek zajęty – na wolny bok (prawy, jeśli nie stoi tam figurka)
  const candlesX = !centerItem ? cx : sideEmoji.length ? top.x + 30 : top.x + top.w - 30
  const sideX = [top.x + top.w - 30, centerItem || has('swieczki') ? null : top.x + 30].filter(Boolean)

  // „Kamera”: ile miejsca zajmuje tort z dekoracjami i jak bardzo można go przybliżyć.
  const above = Math.max(
    12,
    has('napis') && napis ? 100 : 0,
    has('balony') ? 104 : 0,
    has('tecza') ? top.w * 0.36 + 8 : 0,
    has('swieczki') || sideEmoji.length || centerItem ? 62 : 0,
    has('pampas') ? 58 : 0,
    has('kwiaty') || has('kwiatyBiale') || has('owoce') ? 22 : 0,
  )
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
        <radialGradient id="pearl" cx="0.35" cy="0.35">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e6dccf" />
        </radialGradient>
      </defs>

      <motion.g
        initial={false}
        animate={{ scale: zoom, y: lift }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        style={{ originX: 0.5, originY: 1 }}
      >
        {/* patera */}
        <ellipse cx={cx} cy={PLATE_Y + 22} rx={185} ry={12} fill="#3d2b1f" opacity="0.08" />
        <path
          d={`M ${cx - 40} ${PLATE_Y + 8} L ${cx - 26} ${PLATE_Y + 20} L ${cx + 26} ${PLATE_Y + 20} L ${cx + 40} ${PLATE_Y + 8} Z`}
          fill="#e9dfe6"
        />
        <ellipse cx={cx} cy={PLATE_Y + 4} rx={175} ry={10} fill="#f6eef3" stroke="#e4d6de" />

        {/* tło nad tortem: tęcza i baloniki stoją za tortem */}
        <AnimatePresence>
          {has('tecza') && (
            <motion.g key="tecza" {...fade} style={{ transformOrigin: `${cx}px ${top.y}px` }}>
              {RAINBOW.map((col, k) => (
                <path
                  key={col}
                  d={`M ${cx - top.w * 0.36 + k * 7} ${top.y + 2} A ${top.w * 0.36 - k * 7} ${top.w * 0.36 - k * 7} 0 0 1 ${cx + top.w * 0.36 - k * 7} ${top.y + 2}`}
                  fill="none"
                  stroke={col}
                  strokeWidth="7"
                />
              ))}
              <Cloud cx={cx - top.w * 0.36 + 6} cy={top.y - 2} s={0.8} />
              <Cloud cx={cx + top.w * 0.36 - 6} cy={top.y - 2} s={0.8} />
            </motion.g>
          )}
          {has('balony') && (
            <motion.g key="balony" {...fade} style={{ transformOrigin: `${top.x}px ${top.y}px` }}>
              {[
                [top.x - 14, top.y - 96, '#f48fb1', top.x + 6],
                [top.x + 12, top.y - 110, '#90caf9', top.x + 10],
                [top.x - 38, top.y - 70, '#ffd54f', top.x + 3],
              ].map(([bx, by, col, sx], k) => (
                <g key={k} className={`balloon balloon-${k}`} style={{ transformOrigin: `${sx}px ${top.y}px` }}>
                  <path d={`M ${sx} ${top.y} Q ${(sx + bx) / 2 + 8} ${(top.y + by) / 2} ${bx} ${by + 17}`} stroke="#b9a8b2" strokeWidth="1.2" fill="none" />
                  <ellipse cx={bx} cy={by} rx="13" ry="16" fill={col} />
                  <path d={`M ${bx - 3} ${by + 16} l 3 4 l 3 -4 Z`} fill={col} />
                  <ellipse cx={bx - 4} cy={by - 6} rx="3" ry="5" fill="#fff" opacity="0.5" />
                </g>
              ))}
            </motion.g>
          )}
        </AnimatePresence>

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
              <ellipse cx={cx} cy={t.y + 2} rx={t.w / 2} ry="7" fill={kolor.hex} className="cake-fill" />

              {has('falbanki') &&
                [22, 42, 62].map(dy => {
                  const n = Math.round(t.w / 18)
                  const seg = t.w / n
                  let d = `M ${t.x + 2} ${t.y + dy}`
                  for (let k = 0; k < n; k++) d += ` q ${seg / 2} 9 ${seg} 0`
                  return <path key={dy} d={d} fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="3.5" strokeLinecap="round" />
                })}

              {has('zloto') && (
                <>
                  <rect x={t.x} y={t.y + TIER_H - 9} width={t.w} height="5" fill="url(#gold)" />
                  {Array.from({ length: Math.round(t.w / 26) }, (_, k) => (
                    <circle key={k} cx={t.x + 13 + k * 26} cy={t.y + TIER_H / 2 - 4} r="2.2" fill="#d9b25c" />
                  ))}
                </>
              )}

              {has('perly') && (
                <>
                  {Array.from({ length: Math.max(3, Math.round(t.w / 60)) }, (_, k) => {
                    const seg = (t.w * 0.76) / Math.max(3, Math.round(t.w / 60))
                    const sx = t.x + 8 + k * seg
                    return Array.from({ length: 7 }, (_, j) => {
                      const a = (j / 6) * Math.PI
                      return (
                        <circle key={`${k}-${j}`} cx={sx + seg / 2 - (Math.cos(a) * seg) / 2} cy={t.y + 12 + Math.sin(a) * 16} r="2.6" fill="url(#pearl)" />
                      )
                    })
                  })}
                  {Array.from({ length: Math.round(t.w / 9) }, (_, k) => (
                    <circle key={`b${k}`} cx={t.x + 5 + k * 9} cy={t.y + TIER_H - 3} r="3.4" fill="url(#pearl)" />
                  ))}
                </>
              )}

              {has('posypka') &&
                Array.from({ length: Math.round(t.w / 9) }, (_, k) => {
                  const s = i * 100 + k
                  return (
                    <rect
                      key={k}
                      x={t.x + 6 + rnd(s) * (t.w * 0.74 - 12)}
                      y={t.y + 10 + rnd(s + 0.5) * (TIER_H - 22)}
                      width="7"
                      height="2.6"
                      rx="1.3"
                      fill={SPRINKLES[k % SPRINKLES.length]}
                      transform={`rotate(${rnd(s + 0.25) * 180} ${t.x + 9 + rnd(s) * (t.w * 0.74 - 12)} ${t.y + 11 + rnd(s + 0.5) * (TIER_H - 22)})`}
                    />
                  )
                })}

              {has('chmurki') && (
                <>
                  <Cloud cx={t.x + t.w * 0.2} cy={t.y + TIER_H * 0.45} s={0.9} />
                  <Cloud cx={t.x + t.w * 0.5} cy={t.y + TIER_H * 0.7} s={0.7} />
                </>
              )}

              <Slice t={t} para={pary[i] || pary[0]} shade={kolor.shade} />
              {has('drip') && <path d={dripPath(t)} fill={dripColor} />}
            </motion.g>
          ))}
        </AnimatePresence>

        {/* dekoracje na wierzchu i bokach */}
        <AnimatePresence>
          {has('pampas') && (
            <motion.g key="pampas" {...fade} style={{ transformOrigin: `${top.x}px ${top.y}px` }}>
              {[-38, -24, -10, 6].map((rot, k) => (
                <g key={k} transform={`rotate(${rot} ${top.x + 16} ${top.y + 6})`}>
                  <line x1={top.x + 16} y1={top.y + 6} x2={top.x + 16} y2={top.y - 54 + k * 6} stroke="#cdb48a" strokeWidth="1.4" />
                  <ellipse cx={top.x + 16} cy={top.y - 40 + k * 6} rx="6" ry="17" fill={k % 2 ? '#efe2c6' : '#e2cfa6'} opacity="0.95" />
                </g>
              ))}
            </motion.g>
          )}
          {has('kwiaty') && (
            <motion.g key="kwiaty" {...fade} style={{ transformOrigin: `${cx}px ${top.y}px` }}>
              <Flowers tiers={tiers} top={top} bottom={bottom} colors={['#f7b6c8', '#fff', '#e9a6d6']} />
            </motion.g>
          )}
          {has('kwiatyBiale') && (
            <motion.g key="kwiatyBiale" {...fade} style={{ transformOrigin: `${cx}px ${top.y}px` }}>
              <Flowers tiers={tiers} top={top} bottom={bottom} colors={['#ffffff', '#f6efe4', '#fdf8f0']} />
            </motion.g>
          )}
          {has('owoce') && (
            <motion.g key="owoce" {...fade} style={{ transformOrigin: `${cx}px ${top.y}px` }}>
              <Strawberry cx={top.x + 22} cy={top.y - 2} />
              <Strawberry cx={top.x + 40} cy={top.y + 1} />
              <circle cx={top.x + 58} cy={top.y} r="4.5" fill="#3b3f8f" />
              <circle cx={top.x + 66} cy={top.y + 2} r="4" fill="#3b3f8f" />
              <circle cx={top.x + 31} cy={top.y + 4} r="3.5" fill="#c8243e" />
            </motion.g>
          )}
          {has('posypka') && (
            <motion.g key="posypka-top" {...fade} style={{ transformOrigin: `${cx}px ${top.y}px` }}>
              {Array.from({ length: 16 }, (_, k) => (
                <rect
                  key={k}
                  x={cx - top.w * 0.4 + rnd(k + 7) * top.w * 0.8}
                  y={top.y - 3 + rnd(k + 3.3) * 8}
                  width="6"
                  height="2.4"
                  rx="1.2"
                  fill={SPRINKLES[k % SPRINKLES.length]}
                />
              ))}
            </motion.g>
          )}
          {has('swieczki') && (
            <motion.g key="swieczki" {...fade} style={{ transformOrigin: `${candlesX}px ${top.y}px` }}>
              <Candles cx={candlesX} y={top.y} gap={centerItem ? 15 : 22} />
            </motion.g>
          )}
          {centerItem === 'cyfra' && (
            <motion.text
              key="cyfra"
              {...fade}
              x={cx}
              y={top.y - 2}
              textAnchor="middle"
              fontFamily="'Playfair Display', serif"
              fontWeight="700"
              fontSize="58"
              fill="url(#gold)"
              stroke="#fff"
              strokeWidth="5"
              paintOrder="stroke"
              style={{ transformOrigin: `${cx}px ${top.y}px` }}
            >
              {cyfra}
            </motion.text>
          )}
          {centerItem === 'krzyzyk' && (
            <motion.g key="krzyzyk" {...fade} style={{ transformOrigin: `${cx}px ${top.y}px` }}>
              <rect x={cx - 4} y={top.y - 58} width="8" height="56" rx="2" fill="url(#gold)" stroke="#fff" strokeWidth="1.5" />
              <rect x={cx - 18} y={top.y - 46} width="36" height="8" rx="2" fill="url(#gold)" stroke="#fff" strokeWidth="1.5" />
            </motion.g>
          )}
          {sideEmoji.map((emoji, k) =>
            sideX[k] ? (
              <motion.text
                key={`side-${emoji}`}
                {...fade}
                x={sideX[k]}
                y={top.y - 4}
                textAnchor="middle"
                fontSize="42"
                style={{ transformOrigin: `${sideX[k]}px ${top.y}px` }}
              >
                {emoji}
              </motion.text>
            ) : null,
          )}
          {has('napis') && napis && (
            <motion.g key="napis" {...fade} style={{ transformOrigin: `${cx}px ${top.y}px` }}>
              <line x1={cx - 40} y1={top.y - 4} x2={cx - 40} y2={top.y - 70} stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
              <line x1={cx + 40} y1={top.y - 4} x2={cx + 40} y2={top.y - 70} stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
              <text
                x={cx}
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
