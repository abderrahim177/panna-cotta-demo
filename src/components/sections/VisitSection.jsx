import Eyebrow from '../ui/Eyebrow.jsx'
import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import PhoneIcon from '../ui/icons/PhoneIcon.jsx'
import PinIcon from '../ui/icons/PinIcon.jsx'
import { business, whatsappLink } from '../../data/business.js'

export default function VisitSection() {
  return (
    <section className="section" id="visit">
      <div className="wrap">
        <div className="visit__panel">
          <div className="visit__grid">
            <div>
              <p className="visit__block-title">العنوان</p>
              <p className="visit__text">
                {business.address}
                <small>قريب من حي الشرف، فوسط بني ملال.</small>
              </p>

              <div className="visit__actions">
                <a
                  className="btn btn--gold"
                  href={whatsappLink('السلام، بغيت نحجز طاولة')}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon className="btn__icon" />
                  حجز طاولة
                </a>
                <a className="btn btn--ghost" href={business.phoneHref}>
                  <PhoneIcon className="btn__icon" />
                  عيّط
                </a>
                <a
                  className="btn btn--ghost"
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <PinIcon className="btn__icon" />
                  الخريطة
                </a>
              </div>
            </div>

            <div>
              <p className="visit__block-title">الأوقات</p>
              {business.hours.map((row) => (
                <div className="hours-row" key={row.day}>
                  <span className="hours-row__day">{row.day}</span>
                  <span className="hours-row__time ltr">{row.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
