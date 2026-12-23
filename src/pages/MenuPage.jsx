import PageHead from '../components/sections/PageHead.jsx'
import MenuColumn from '../components/sections/MenuColumn.jsx'
import CallToAction from '../components/sections/CallToAction.jsx'
import { menu } from '../data/menu.js'

export default function MenuPage() {
  return (
    <>
      <PageHead
        eyebrow="المينو"
        title="المينو"
        lead="الأطباق اللي كنخدمو. الأثمنة كتبدل من وقت لوقت، علاش ما كتبناش هنا — سولنا فواتساب وكنقولو ليك الثمن دابا."
      />

      <section className="section">
        <div className="wrap">
          <div className="menu-grid menu-grid--flow">
            {menu.map((category) => (
              <MenuColumn
                key={category.id}
                title={category.title}
                note={category.note}
                items={category.items}
              />
            ))}
          </div>
          <p className="section__note" style={{ marginBlockStart: 'var(--s-7)' }}>
            ومشروبات باردة وساخنة مع كل طلب.
          </p>
        </div>
      </section>

      <CallToAction />
    </>
  )
}
