import InfoRow from '../ui/InfoRow.jsx'
import { business } from '../../data/business.js'

export default function InfoCard() {
  return (
    <aside className="border border-line bg-linear-to-b from-ink-card to-ink-raise p-6">
      <p className="border-b border-line pb-4 text-label uppercase tracking-[0.24em] text-gold">
        المعلومات
      </p>

      <InfoRow label="العنوان">{business.address}</InfoRow>

      <InfoRow label="التيليفون">
        <a href={business.phoneHref} dir="ltr">
          {business.phone}
        </a>
      </InfoRow>

      <InfoRow label="الأوقات">
        <span className="ltr">{business.hours[0].time}</span>
        <br />
        <span className="text-label text-cream-soft">
          الأحد حتى {business.hours[1].time.split('—')[1].trim()}
        </span>
      </InfoRow>

      <InfoRow label="الخدمات">{business.services.join(' · ')}</InfoRow>
    </aside>
  )
}
