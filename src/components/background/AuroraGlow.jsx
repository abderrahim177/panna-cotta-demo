/**
 * Two or three wide, very soft pools of gold light. They drift against each
 * other slowly enough that you feel the movement more than you see it.
 *
 * 'site' is the fixed, viewport-sized layer, so its pools are sized against the
 * viewport and capped in rem: the same composition on a phone as on a desktop.
 */
const sizes = {
  hero: {
    gold: ['78rem', '52rem'],
    cream: ['46rem', '38rem'],
    deep: ['58rem', '30rem'],
  },
  page: {
    gold: ['58rem', '34rem'],
    cream: ['32rem', '26rem'],
    deep: ['40rem', '20rem'],
  },
  site: {
    gold: ['min(86vw, 78rem)', 'min(56vw, 52rem)'],
    cream: ['min(50vw, 46rem)', 'min(40vw, 38rem)'],
    deep: ['min(62vw, 58rem)', 'min(32vw, 30rem)'],
  },
}

export default function AuroraGlow({ variant }) {
  const [goldW, goldH] = sizes[variant].gold
  const [creamW, creamH] = sizes[variant].cream
  const [deepW, deepH] = sizes[variant].deep

  return (
    <div className="absolute inset-0">
      <div
        className="bd-glow bd-glow--gold bd-anim bd-drift-1"
        style={{ width: goldW, height: goldH, top: '-30%', right: '-20%' }}
      />
      <div
        className="bd-glow bd-glow--cream bd-anim bd-drift-2"
        style={{ width: creamW, height: creamH, top: '-12%', left: '-16%' }}
      />
      <div
        className="bd-glow bd-glow--deep bd-anim bd-drift-3"
        style={{ width: deepW, height: deepH, bottom: '-24%', left: '18%' }}
      />
    </div>
  )
}
