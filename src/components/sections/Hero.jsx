import Eyebrow from '../ui/Eyebrow.jsx'
import Button, { buttonIcon } from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import BackgroundField from '../background/BackgroundField.jsx'
import { business, whatsappLink } from '../../data/business.js'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-ink">
      <BackgroundField variant="hero" />
      <div className="relative z-10 mx-auto grid w-full max-w-wrap gap-12 px-gutter pt-[clamp(3.5rem,9vw,8rem)] pb-[clamp(3rem,6vw,5rem)] hero:grid-cols-[minmax(0,1fr)_auto] hero:items-stretch">
        <div>
          <div className="mb-6">
            <Eyebrow>
              {business.city} · {business.area}
            </Eyebrow>
          </div>

          <h1 className="font-display text-mark leading-[0.92] font-bold tracking-[-0.01em] text-gold italic">
            {business.name}
          </h1>

          <p className="mt-4 mb-8 flex items-center gap-3 text-label uppercase tracking-[0.34em] text-cream-soft">
            <span className="ltr">{business.tagline}</span>
            <i className="tracking-[0.3em] text-gold not-italic" aria-hidden="true">
              ✦ ✦ ✦
            </i>
          </p>

          <p className="max-w-[34rem] text-lead text-cream-soft">
            تاكو، برغر، سباغيتي، وأطباق كاملة. مطعم فبني ملال كيخدم من الظهر حتى
            منتصف الليل، مع توصيل وتاك أوت وتراس.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href={whatsappLink('السلام، بغيت نطلب من Panna Cotta')}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className={buttonIcon} />
              طلب فواتساب
            </Button>
            <Button variant="ghost" to="/menu">
              شوف المينو
            </Button>
          </div>

          <dl className="mt-12 mb-4 grid gap-4 border-t border-line pt-6 sm:grid-cols-3 sm:gap-6">
            <div className="grid gap-1">
              <dt className="text-label uppercase tracking-[0.2em] text-gold">الأوقات</dt>
              <dd className="text-small text-cream">
                <span className="ltr">12:00 — 00:00</span> كل نهار
              </dd>
            </div>
            <div className="grid gap-1">
              <dt className="text-label uppercase tracking-[0.2em] text-gold">الخدمات</dt>
              <dd className="text-small text-cream">توصيل · تاك أوت · تراس</dd>
            </div>
            <div className="grid gap-1">
              <dt className="text-label uppercase tracking-[0.2em] text-gold">العنوان</dt>
              <dd className="text-small text-cream">{business.area}</dd>
            </div>
          </dl>
        </div>

        <p
          className="ltr hidden border-s border-line ps-4 text-label uppercase tracking-[0.42em] text-cream-soft [writing-mode:vertical-rl] hero:flex hero:items-start hero:justify-start hero:justify-self-end hero:self-stretch hero:border-gold-line hero:pr-2"
          aria-hidden="true"
        >
          {business.name} · Beni Mellal
        </p>
      </div>
    </section>
  )
}
