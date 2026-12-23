import Button, { buttonIcon } from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import { whatsappLink } from '../../data/business.js'

export default function OrderBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[45] border-t border-gold-line bg-ink/94 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] backdrop-blur-[10px] phone:hidden">
      <Button
        className="w-full"
        href={whatsappLink('السلام، بغيت نطلب')}
        target="_blank"
        rel="noreferrer"
      >
        <WhatsAppIcon className={buttonIcon} />
        طلب فواتساب
      </Button>
    </div>
  )
}
