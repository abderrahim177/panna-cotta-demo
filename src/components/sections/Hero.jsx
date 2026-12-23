import { Link } from 'react-router-dom'
import Eyebrow from '../ui/Eyebrow.jsx'
import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import { business, whatsappLink } from '../../data/business.js'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner wrap">
        <div>
          <div className="hero__eyebrow">
            <Eyebrow>
              {business.city} · {business.area}
            </Eyebrow>
          </div>

          <h1 className="hero__mark">{business.name}</h1>

          <p className="hero__tagline">
            <span className="ltr">{business.tagline}</span>
            <i aria-hidden="true">✦ ✦ ✦</i>
          </p>

          <p className="hero__lead">
            تاكو، برغر، سباغيتي، وأطباق كاملة. مطعم فبني ملال كيخدم من الظهر حتى
            منتصف الليل، مع توصيل وتاك أوت وتراس.
          </p>

          <div className="hero__actions">
            <a
              className="btn btn--gold"
              href={whatsappLink('السلام، بغيت نطلب من Panna Cotta')}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="btn__icon" />
              طلب فواتساب
            </a>
            <Link className="btn btn--ghost" to="/menu">
              شوف المينو
            </Link>
          </div>

          <dl className="hero__facts">
            <div className="fact">
              <dt className="fact__label">الأوقات</dt>
              <dd className="fact__value">
                <span className="ltr">12:00 — 00:00</span> كل نهار
              </dd>
            </div>
            <div className="fact">
              <dt className="fact__label">الخدمات</dt>
              <dd className="fact__value">توصيل · تاك أوت · تراس</dd>
            </div>
            <div className="fact">
              <dt className="fact__label">العنوان</dt>
              <dd className="fact__value">{business.area}</dd>
            </div>
          </dl>
        </div>

        <p className="hero__edge ltr" aria-hidden="true">
          {business.name} · Beni Mellal
        </p>
      </div>
    </section>
  )
}
