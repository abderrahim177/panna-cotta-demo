const bands = {
  hero: [
    { id: 'bd-wave-a', opacity: 0.26, delay: '0s', path: 'M0 132 C 150 96 288 168 432 158 C 576 148 660 84 816 100 C 972 116 1060 176 1200 164 C 1300 156 1372 132 1440 140 L1440 320 L0 320 Z' },
    { id: 'bd-wave-b', opacity: 0.17, delay: '-18s', path: 'M0 186 C 168 150 300 214 456 206 C 612 198 700 140 852 154 C 1004 168 1104 220 1244 210 C 1330 204 1392 186 1440 190 L1440 320 L0 320 Z' },
    { id: 'bd-wave-c', opacity: 0.1, delay: '-36s', path: 'M0 238 C 180 210 320 262 480 256 C 640 250 740 206 900 216 C 1060 226 1140 264 1276 258 C 1352 255 1404 244 1440 246 L1440 320 L0 320 Z' },
  ],
  page: [
    { id: 'bd-wave-d', opacity: 0.2, delay: '0s', path: 'M0 214 C 168 186 300 240 456 232 C 612 224 700 176 852 188 C 1004 200 1104 244 1244 236 C 1330 231 1392 216 1440 220 L1440 320 L0 320 Z' },
    { id: 'bd-wave-e', opacity: 0.11, delay: '-24s', path: 'M0 262 C 180 240 320 282 480 276 C 640 270 740 236 900 244 C 1060 252 1140 282 1276 276 C 1352 273 1404 264 1440 266 L1440 320 L0 320 Z' },
  ],
  // the site layer sits behind body copy the whole way down, so it reads quieter
  site: [
    { id: 'bd-wave-site-a', opacity: 0.15, delay: '0s', path: 'M0 196 C 168 168 300 222 456 214 C 612 206 700 158 852 170 C 1004 182 1104 226 1244 218 C 1330 213 1392 198 1440 202 L1440 320 L0 320 Z' },
    { id: 'bd-wave-site-b', opacity: 0.08, delay: '-26s', path: 'M0 252 C 180 230 320 272 480 266 C 640 260 740 226 900 234 C 1060 242 1140 272 1276 266 C 1352 263 1404 254 1440 256 L1440 320 L0 320 Z' },
  ],
}

const heights = {
  hero: 'h-[46%]',
  page: 'h-[46%]',
  site: 'h-[34%]',
}

/** Layered waves along the bottom edge, the way a haikei wave reads: stacked,
 *  low contrast, drifting sideways at different speeds. */
export default function WaveBands({ variant }) {
  return (
    <svg
      className={`absolute inset-x-0 bottom-0 w-full ${heights[variant]}`}
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <defs>
        {bands[variant].map((band) => (
          <linearGradient key={band.id} id={band.id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(227, 193, 118)" stopOpacity="0.34" />
            <stop offset="70%" stopColor="rgb(200, 162, 74)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="rgb(200, 162, 74)" stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>
      {bands[variant].map((band) => (
        <g key={band.id} className="bd-anim bd-wave" style={{ animationDelay: band.delay }}>
          <path d={band.path} fill={`url(#${band.id})`} opacity={band.opacity} />
          <path d={band.path} fill="none" stroke="rgb(227, 193, 118)" strokeOpacity="0.11" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </g>
      ))}
    </svg>
  )
}
