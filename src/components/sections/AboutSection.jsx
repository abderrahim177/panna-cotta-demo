import SectionHeading from '../ui/SectionHeading.jsx'
import InfoCard from './InfoCard.jsx'

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHeading
          eyebrow="المطعم"
          title="ماكلة فبني ملال، من الظهر حتى منتصف الليل"
        />

        <div className="about__grid">
          <div className="about__body">
            <p>
              <strong>Panna Cotta</strong> مطعم فحي الشرف، شارع 3 مارس. كيقدم
              التاكو والبرغر، الطليان، وأطباق كاملة، وحلويات فآخر الوجبة.
            </p>
            <p>
              تقدر تاكل فالمحل فتراس، ولا تدي الطلب معاك (تاك أوت)، ولا تطلب
              توصيل حتى لباب الدار. وباش تحجز طاولة، غير صيفط رسالة فواتساب.
            </p>
          </div>

          <InfoCard />
        </div>
      </div>
    </section>
  )
}
