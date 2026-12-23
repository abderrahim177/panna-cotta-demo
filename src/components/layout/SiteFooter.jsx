import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'
import { business } from '../../data/business.js'
import { nav } from '../../data/nav.js'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand">
            <Brand asLink={false} />
            <p className="footer__tagline ltr">{business.tagline}</p>
          </div>

          <div>
            <p className="footer__col-title">الصفحات</p>
            <ul className="footer__list">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer__col-title">التواصل</p>
            <ul className="footer__list">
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

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {business.name} — {business.city}
          </p>
          <p className="footer__demo">
            صفحة تجريبية (demo) — ماشي الموقع الرسمي للمطعم
          </p>
        </div>
      </div>
    </footer>
  )
}
