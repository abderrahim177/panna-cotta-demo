/**
 * Three organic glass shapes at different depths: a near one that morphs, a
 * mid one that only floats, and a far one that is blurred into the light.
 * Each is a single div with an organic border-radius and a gold-lit gradient.
 */
export default function BlobCluster({ variant }) {
  const hero = variant === 'hero'

  return (
    <div className="absolute inset-0">
      <div
        className="bd-blob bd-blob--near bd-anim bd-morph-1"
        style={{
          width: hero ? '34rem' : '19rem',
          height: hero ? '30rem' : '16rem',
          bottom: hero ? '-14%' : '-34%',
          right: hero ? '-8%' : '-12%',
        }}
      />
      <div
        className="bd-blob bd-blob--mid bd-anim bd-float-2"
        style={{
          width: hero ? '20rem' : '11rem',
          height: hero ? '18rem' : '10rem',
          top: hero ? '4%' : '-26%',
          left: hero ? '2%' : '-8%',
        }}
      />
      <div
        className="bd-blob bd-blob--far bd-anim bd-float-3"
        style={{
          width: hero ? '13rem' : '8rem',
          height: hero ? '12rem' : '7rem',
          top: hero ? '34%' : '16%',
          right: hero ? '30%' : '38%',
        }}
      />
    </div>
  )
}
