/**
 * Three organic glass shapes at different depths: a near one that morphs, a
 * mid one that only floats, and a far one that is blurred into the light.
 * Each is a single div with an organic border-radius and a gold-lit gradient.
 *
 * 'site' sizes them against the viewport (capped in rem) so a phone sees the
 * same quiet composition rather than one blob filling the screen.
 */
const sizes = {
  hero: { near: ['34rem', '30rem'], mid: ['20rem', '18rem'], far: ['13rem', '12rem'] },
  page: { near: ['19rem', '16rem'], mid: ['11rem', '10rem'], far: ['8rem', '7rem'] },
  site: {
    near: ['min(42vw, 34rem)', 'min(38vw, 30rem)'],
    mid: ['min(24vw, 20rem)', 'min(22vw, 18rem)'],
    far: ['min(16vw, 13rem)', 'min(15vw, 12rem)'],
  },
}

const places = {
  hero: {
    near: { bottom: '-14%', right: '-8%' },
    mid: { top: '4%', left: '2%' },
    far: { top: '34%', right: '30%' },
  },
  page: {
    near: { bottom: '-34%', right: '-12%' },
    mid: { top: '-26%', left: '-8%' },
    far: { top: '16%', right: '38%' },
  },
  site: {
    near: { bottom: '-20%', right: '-12%' },
    mid: { top: '2%', left: '1%' },
    far: { top: '36%', right: '28%' },
  },
}

export default function BlobCluster({ variant }) {
  const box = (name) => ({
    width: sizes[variant][name][0],
    height: sizes[variant][name][1],
    ...places[variant][name],
  })

  return (
    <div className="absolute inset-0">
      <div className="bd-blob bd-blob--near bd-anim bd-morph-1" style={box('near')} />
      <div className="bd-blob bd-blob--mid bd-anim bd-float-2" style={box('mid')} />
      <div className="bd-blob bd-blob--far bd-anim bd-float-3" style={box('far')} />
    </div>
  )
}
