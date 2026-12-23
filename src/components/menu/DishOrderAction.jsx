import Button, { buttonIcon } from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import { whatsappLink } from '../../data/business.js'

export default function DishOrderAction({ dishName }) {
  return (
    <Button
      className="w-full"
      href={whatsappLink(`السلام، بغيت نطلب ${dishName}`)}
      target="_blank"
      rel="noreferrer"
    >
      <WhatsAppIcon className={buttonIcon} />
      طلب هاد الطبق
    </Button>
  )
}
