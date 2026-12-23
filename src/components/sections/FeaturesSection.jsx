import SectionHeading from '../ui/SectionHeading.jsx'
import Feature from '../ui/Feature.jsx'
import DeliveryIcon from '../ui/icons/DeliveryIcon.jsx'
import BagIcon from '../ui/icons/BagIcon.jsx'
import TerraceIcon from '../ui/icons/TerraceIcon.jsx'
import CalendarIcon from '../ui/icons/CalendarIcon.jsx'

const features = [
  {
    icon: <DeliveryIcon className="feature__icon" />,
    title: 'توصيل',
    text: 'الطلب كيوصلك لباب الدار، ونتا فبني ملال.',
  },
  {
    icon: <BagIcon className="feature__icon" />,
    title: 'تاك أوت',
    text: 'طلبك واجد فالوقت، تدي معاك ولا توقف غير دقيقة.',
  },
  {
    icon: <TerraceIcon className="feature__icon" />,
    title: 'تراس',
    text: 'بلاصة برا، للعشية مع الصحاب ولا مع العائلة.',
  },
  {
    icon: <CalendarIcon className="feature__icon" />,
    title: 'حجز طاولة',
    text: 'رسالة وحدة فواتساب وكيبقى ليك بلاصتك.',
  },
]

export default function FeaturesSection() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading
          eyebrow="كيفاش تطلب"
          title="أربع طرق باش تاكل عندنا"
        />
        <div className="features">
          {features.map((feature) => (
            <Feature key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
