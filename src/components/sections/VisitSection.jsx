import Button, { buttonIcon } from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import PhoneIcon from '../ui/icons/PhoneIcon.jsx'
import PinIcon from '../ui/icons/PinIcon.jsx'
import Reveal from '../ui/Reveal.jsx'
import { business, whatsappLink } from '../../data/business.js'

export default function VisitSection() {
  return (
    <section className="py-section [.page-head+&]:pt-[clamp(2.25rem,4.5vw,3.5rem)]" id="visit">
      <div className="mx-auto w-full max-w-wrap px-gutter">
        <Reveal className="grid gap-12 border border-gold-line bg-ink-raise/80 bg-visit-glow p-[clamp(1.5rem,4vw,3.5rem)]">
          <div className="grid gap-8 nav:grid-cols-2 nav:gap-16">
            <div>
              <p className="mb-3 text-label uppercase tracking-[0.24em] text-gold">العنوان</p>
              <p className="text-lead leading-[1.6] text-cream [&_small]:mt-2 [&_small]:block [&_small]:text-small [&_small]:text-cream-soft">
                {business.address}
                <small>قريب من حي الشرف، فوسط بني ملال.</small>
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={whatsappLink('السلام، بغيت نحجز طاولة')}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon className={buttonIcon} />
                  حجز طاولة
                </Button>
                <Button variant="ghost" href={business.phoneHref}>
                  <PhoneIcon className={buttonIcon} />
                  عيّط
                </Button>
                <Button variant="ghost" href={business.mapsUrl} target="_blank" rel="noreferrer">
                  <PinIcon className={buttonIcon} />
                  الخريطة
                </Button>
              </div>
            </div>

            <div>
              <p className="mb-3 text-label uppercase tracking-[0.24em] text-gold">الأوقات</p>
              {business.hours.map((row) => (
                <div
                  className="flex justify-between gap-4 border-b border-line py-3 text-small last:border-b-0"
                  key={row.day}
                >
                  <span className="text-cream-soft">{row.day}</span>
                  <span className="ltr text-cream tabular-nums">{row.time}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
