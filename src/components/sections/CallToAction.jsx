import Button, { buttonIcon } from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import PhoneIcon from '../ui/icons/PhoneIcon.jsx'
import StarRule from '../ui/StarRule.jsx'
import Reveal from '../ui/Reveal.jsx'
import { business, whatsappLink } from '../../data/business.js'

export default function CallToAction() {
  return (
    <section className="border-y border-line bg-ink-raise/70 py-section">
      <div className="mx-auto w-full max-w-wrap px-gutter">
        <Reveal>
          <StarRule />
        </Reveal>
        <Reveal as="h2" delay={60} className="my-4 text-h2">
          الطلب غير برسالة
        </Reveal>
        <Reveal as="p" delay={110} className="max-w-measure text-lead text-cream-soft">
          صيفط لينا شنو بغيت، ووقتاش، وواش غادي تاكل فالمحل ولا توصيل. حنا
          كنجاوبو فواتساب.
        </Reveal>
        <Reveal delay={160} className="mt-8 flex flex-wrap gap-3">
          <Button
            href={whatsappLink('السلام، بغيت نطلب')}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon className={buttonIcon} />
            فواتساب
          </Button>
          <Button variant="ghost" href={business.phoneHref}>
            <PhoneIcon className={buttonIcon} />
            {business.phone}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
