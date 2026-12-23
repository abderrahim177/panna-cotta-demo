import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading.jsx'
import MenuColumn from './MenuColumn.jsx'
import { menu } from '../../data/menu.js'

export default function MenuPreview() {
  return (
    <section className="section section--raised" id="menu">
      <div className="wrap">
        <SectionHeading
          eyebrow="المينو"
          title="شنو كاين فالطبق"
          note="هادو بعض الأطباق من المينو. الأثمنة كتبدل، سولنا فواتساب ولا فالمحل."
        />

        <div className="menu-grid menu-grid--three">
          {menu.slice(0, 3).map((category) => (
            <MenuColumn
              key={category.id}
              title={category.title}
              note={category.note}
              items={category.items}
            />
          ))}
        </div>

        <div className="menu-more">
          <Link className="btn btn--ghost" to="/menu">
            المينو كامل
          </Link>
        </div>
      </div>
    </section>
  )
}
