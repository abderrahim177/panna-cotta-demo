import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import PhoneIcon from '../ui/icons/PhoneIcon.jsx'
import StarRule from '../ui/StarRule.jsx'
import { business, whatsappLink } from '../../data/business.js'

export default function CallToAction() {
  return (
    <section className="section section--raised">
      <div className="wrap">
        <StarRule />
        <h2 className="section__title">الطلب غير برسالة</h2>
        <p className="section__note">
          صيفط لينا شنو بغيت، ووقتاش، وواش غادي تاكل فالمحل ولا توصيل. حنا
          كنجاوبو فواتساب.
        </p>
        <div className="hero__actions">
          <a
            className="btn btn--gold"
            href={whatsappLink('السلام، بغيت نطلب')}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon className="btn__icon" />
            فواتساب
          </a>
          <a className="btn btn--ghost" href={business.phoneHref}>
            <PhoneIcon className="btn__icon" />
            {business.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
