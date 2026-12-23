import InfoRow from '../ui/InfoRow.jsx'
import { business } from '../../data/business.js'

export default function InfoCard() {
  return (
    <aside className="info-card">
      <p className="info-card__title">المعلومات</p>

      <InfoRow label="العنوان">{business.address}</InfoRow>

      <InfoRow label="التيليفون">
        <a href={business.phoneHref} dir="ltr">
          {business.phone}
        </a>
      </InfoRow>

      <InfoRow label="الأوقات">
        <span className="ltr">{business.hours[0].time}</span>
        <br />
        <span style={{ color: 'var(--cream-soft)', fontSize: 'var(--t-label)' }}>
          الأحد حتى {business.hours[1].time.split('—')[1].trim()}
        </span>
      </InfoRow>

      <InfoRow label="الخدمات">{business.services.join(' · ')}</InfoRow>
    </aside>
  )
}
