import PageHead from '../components/sections/PageHead.jsx'
import MenuColumn from '../components/sections/MenuColumn.jsx'
import CallToAction from '../components/sections/CallToAction.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import DishModal from '../components/menu/DishModal.jsx'
import useDishDetail from '../hooks/useDishDetail.js'
import { menu } from '../data/menu.js'

export default function MenuPage() {
  const { dish, open, close } = useDishDetail()

  return (
    <>
      <PageHead
        eyebrow="المينو"
        title="المينو"
        lead="الأطباق اللي كنخدمو. الأثمنة كتبدل من وقت لوقت، علاش ما كتبناش هنا. كليكي على أي طبق باش تشوف التفاصيل، وسولنا فواتساب على الثمن."
      />

      <section className="py-section">
        <div className="mx-auto w-full max-w-wrap px-gutter">
          <div className="grid gap-8 md:block md:columns-2 md:gap-16 md:[&>article]:mb-12 md:[&>article]:break-inside-avoid">
            {menu.map((category, index) => (
              <MenuColumn
                key={category.id}
                title={category.title}
                note={category.note}
                items={category.items}
                onSelect={open}
                delay={Math.min(index, 3) * 70}
              />
            ))}
          </div>
          <Reveal as="p" className="mt-12 max-w-measure text-lead text-cream-soft">
            ومشروبات باردة وساخنة مع كل طلب.
          </Reveal>
        </div>
      </section>

      <CallToAction />

      <DishModal dish={dish} onClose={close} />
    </>
  )
}
