import SectionHeading from '../ui/SectionHeading.jsx'
import InfoCard from './InfoCard.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function AboutSection() {
  return (
    <section className="py-section" id="about">
      <div className="mx-auto w-full max-w-wrap px-gutter">
        <SectionHeading
          eyebrow="المطعم"
          title="ماكلة فبني ملال، من الظهر حتى منتصف الليل"
        />

        <div className="mt-12 grid gap-12 nav:grid-cols-[1.35fr_1fr] nav:items-start nav:gap-16">
          <Reveal
            delay={70}
            className="[&>p]:max-w-measure [&>p]:text-cream-soft [&>p+p]:mt-4 [&>strong]:font-semibold [&>strong]:text-cream"
          >
            <p>
              <strong>Panna Cotta</strong> مطعم فحي الشرف، شارع 3 مارس. كيقدم
              التاكو والبرغر، الطليان، وأطباق كاملة، وحلويات فآخر الوجبة.
            </p>
            <p>
              تقدر تاكل فالمحل فتراس، ولا تدي الطلب معاك (تاك أوت)، ولا تطلب
              توصيل حتى لباب الدار. وباش تحجز طاولة، غير صيفط رسالة فواتساب.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <InfoCard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
