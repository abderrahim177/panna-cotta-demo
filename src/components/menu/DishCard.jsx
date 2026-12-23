import Eyebrow from '../ui/Eyebrow.jsx'
import StarRule from '../ui/StarRule.jsx'
import DishCloseButton from './DishCloseButton.jsx'
import DishDetailRow from './DishDetailRow.jsx'
import DishOrderAction from './DishOrderAction.jsx'

export default function DishCard({ dish, visible, titleId, descId, dialogRef, onClose }) {
  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
      tabIndex={-1}
      className={`relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-[32rem] overflow-y-auto overscroll-contain rounded-xs border border-gold-line bg-ink-card px-6 py-8 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] transition-[opacity,transform] duration-[250ms] ease-soft phone:px-8 ${
        visible ? 'translate-y-0 opacity-100 phone:scale-100' : 'translate-y-6 opacity-0 phone:scale-[0.98]'
      }`}
    >
      <DishCloseButton onClick={onClose} />

      <div className="pe-12">
        <Eyebrow>{dish.category}</Eyebrow>
        <h2 id={titleId} className="mt-3 text-h2 text-cream">
          {dish.name}
        </h2>
      </div>

      <div className="mt-4">
        <StarRule />
      </div>

      <p id={descId} className="text-pretty text-lead text-cream-soft">
        {dish.desc}
      </p>

      <dl className="mt-6">
        <DishDetailRow label="الصنف" value={dish.category} />
        <DishDetailRow label="الثمن" value="اسأل عن الثمن" accent />
        <DishDetailRow label="الطلب" value="فواتساب ولا فالتيليفون" />
      </dl>

      <div className="mt-7">
        <DishOrderAction dishName={dish.name} />
      </div>

      <p className="mt-4 text-label tracking-[0.08em] text-cream-soft">
        الأثمنة كتبدل من وقت لوقت، سولنا فواتساب وكنقولو ليك الثمن دابا.
      </p>
    </div>
  )
}
