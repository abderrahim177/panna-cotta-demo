import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import { whatsappLink } from '../../data/business.js'

export default function OrderBar() {
  return (
    <div className="order-bar">
      <a
        className="btn btn--gold order-bar__btn"
        href={whatsappLink('السلام، بغيت نطلب')}
        target="_blank"
        rel="noreferrer"
      >
        <WhatsAppIcon className="btn__icon" />
        طلب فواتساب
      </a>
    </div>
  )
}
