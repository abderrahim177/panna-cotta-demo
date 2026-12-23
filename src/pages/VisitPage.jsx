import PageHead from '../components/sections/PageHead.jsx'
import VisitSection from '../components/sections/VisitSection.jsx'
import CallToAction from '../components/sections/CallToAction.jsx'

export default function VisitPage() {
  return (
    <>
      <PageHead
        eyebrow="الزيارة"
        title="فين كاين وكيفاش توصل"
        lead="المطعم فحي الشرف ببني ملال. كيخدم نهار كامل، وكيقبل التوصيل والتاك أوت والحجز."
      />
      <VisitSection />
      <CallToAction />
    </>
  )
}
