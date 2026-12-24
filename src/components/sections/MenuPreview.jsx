import SectionHeading from '../ui/SectionHeading.jsx'
import MenuColumn from './MenuColumn.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import DishModal from '../menu/DishModal.jsx'
import useDishDetail from '../../hooks/useDishDetail.js'
import { menu } from '../../data/menu.js'

export default function MenuPreview() {
  const { dish, open, close } = useDishDetail()

  return (
    <section className="border-y border-line bg-ink-raise/70 py-section" id="menu">
      <div className="mx-auto w-full max-w-wrap px-gutter">
        <SectionHeading
          eyebrow="المينو"
          title="شنو كاين فالطبق"
          note="هادو بعض الأطباق من المينو. كليكي على أي طبق باش تشوف التفاصيل. الأثمنة كتبدل، سولنا فواتساب ولا فالمحل."
        />

        <div className="mt-12 grid gap-8 menu:grid-cols-3">
          {menu.slice(0, 3).map((category, index) => (
            <MenuColumn
              key={category.id}
              title={category.title}
              note={category.note}
              items={category.items}
              onSelect={open}
              delay={Math.min(index, 2) * 80}
            />
          ))}
        </div>

        <Reveal delay={140} className="mt-12 flex">
          <Button variant="ghost" to="/menu">
            المينو كامل
          </Button>
        </Reveal>
      </div>

      <DishModal dish={dish} onClose={close} />
    </section>
  )
}
