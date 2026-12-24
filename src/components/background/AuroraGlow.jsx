/**
 * Two or three wide, very soft pools of gold light. They drift against each
 * other slowly enough that you feel the movement more than you see it.
 */
export default function AuroraGlow({ variant }) {
  const hero = variant === 'hero'

  return (
    <div className="absolute inset-0">
      <div
        className="bd-glow bd-glow--gold bd-anim bd-drift-1"
        style={{ width: hero ? '78rem' : '58rem', height: hero ? '52rem' : '34rem', top: '-30%', right: '-20%' }}
      />
      <div
        className="bd-glow bd-glow--cream bd-anim bd-drift-2"
        style={{ width: hero ? '46rem' : '32rem', height: hero ? '38rem' : '26rem', top: '-12%', left: '-16%' }}
      />
      <div
        className="bd-glow bd-glow--deep bd-anim bd-drift-3"
        style={{ width: hero ? '58rem' : '40rem', height: hero ? '30rem' : '20rem', bottom: '-24%', left: '18%' }}
      />
    </div>
  )
}
