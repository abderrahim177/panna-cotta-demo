import SectionHeading from '../ui/SectionHeading.jsx'
import Feature from '../ui/Feature.jsx'
import Reveal from '../ui/Reveal.jsx'
import DeliveryIcon from '../ui/icons/DeliveryIcon.jsx'
import BagIcon from '../ui/icons/BagIcon.jsx'
import TerraceIcon from '../ui/icons/TerraceIcon.jsx'
import CalendarIcon from '../ui/icons/CalendarIcon.jsx'

const iconClass = 'size-10 text-gold [stroke-width:1.1]'

const features = [
  {
    icon: <DeliveryIcon className={iconClass} />,
    title: 'توصيل',
    text: 'الطلب كيوصلك لباب الدار، ونتا فبني ملال.',
  },
  {
    icon: <BagIcon className={iconClass} />,
    title: 'تاك أوت',
    text: 'طلبك واجد فالوقت، تدي معاك ولا توقف غير دقيقة.',
  },
  {
    icon: <TerraceIcon className={iconClass} />,
    title: 'تراس',
    text: 'بلاصة برا، للعشية مع الصحاب ولا مع العائلة.',
  },
  {
    icon: <CalendarIcon className={iconClass} />,
    title: 'حجز طاولة',
    text: 'رسالة وحدة فواتساب وكيبقى ليك بلاصتك.',
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-section">
      <div className="mx-auto w-full max-w-wrap px-gutter">
        <SectionHeading eyebrow="كيفاش تطلب" title="أربع طرق باش تاكل عندنا" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 feat:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={Math.min(index, 3) * 70}>
              <Feature {...feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
