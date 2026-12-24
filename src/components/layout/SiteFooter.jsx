import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'
import { business } from '../../data/business.js'
import { nav } from '../../data/nav.js'

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink/92 pt-16 pb-8">
      <div className="mx-auto w-full max-w-wrap px-gutter">
        <div className="grid gap-8 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Brand asLink={false} markClassName="text-[2rem]" />
            <p className="ltr mt-2 text-end text-label uppercase tracking-[0.3em] text-cream-soft">
              {business.tagline}
            </p>
          </div>

          <div>
            <p className="mb-3 text-label uppercase tracking-[0.22em] text-gold">الصفحات</p>
            <ul className="grid gap-2 text-small text-cream-soft [&_a:hover]:text-gold-light">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-label uppercase tracking-[0.22em] text-gold">التواصل</p>
            <ul className="grid gap-2 text-small text-cream-soft [&_a:hover]:text-gold-light">
              <li>
                <a href={business.phoneHref} dir="ltr">
                  {business.phone}
                </a>
              </li>
              <li>{business.area}</li>
              <li>
                <a href={business.mapsUrl} target="_blank" rel="noreferrer">
                  فتح فالخريطة
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-3 border-t border-line pt-6 text-label text-cream-soft md:grid-cols-[1fr_auto] md:items-baseline">
          <p>
            © {new Date().getFullYear()} {business.name} — {business.city}
          </p>
          <p className="tracking-[0.04em] text-gold">
            صفحة تجريبية (demo) — ماشي الموقع الرسمي للمطعم
          </p>
        </div>
      </div>
    </footer>
  )
}
