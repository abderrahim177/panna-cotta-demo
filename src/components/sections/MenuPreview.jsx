import SectionHeading from '../ui/SectionHeading.jsx'
import MenuColumn from './MenuColumn.jsx'
import Button from '../ui/Button.jsx'
import { menu } from '../../data/menu.js'

export default function MenuPreview() {
  return (
    <section className="border-y border-line bg-ink-raise py-section" id="menu">
      <div className="mx-auto w-full max-w-wrap px-gutter">
        <SectionHeading
          eyebrow="المينو"
          title="شنو كاين فالطبق"
          note="هادو بعض الأطباق من المينو. الأثمنة كتبدل، سولنا فواتساب ولا فالمحل."
        />

        <div className="mt-12 grid gap-8 menu:grid-cols-3">
          {menu.slice(0, 3).map((category) => (
            <MenuColumn
              key={category.id}
              title={category.title}
              note={category.note}
              items={category.items}
            />
          ))}
        </div>

        <div className="mt-12 flex">
          <Button variant="ghost" to="/menu">
            المينو كامل
          </Button>
        </div>
      </div>
    </section>
  )
}
