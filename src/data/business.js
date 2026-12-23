export const business = {
  name: 'Panna Cotta',
  tagline: 'ENJOY THE FOOD.',
  city: 'بني ملال',
  area: 'حي الشرف، 3 مارس',
  address: 'حي الشرف، شارع 3 مارس، بني ملال',
  phone: '06 68 79 37 26',
  phoneHref: 'tel:+212668793726',
  whatsappNumber: '212668793726',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Panna+Cotta+Beni+Mellal',
  hours: [
    { day: 'من الاثنين حتى السبت', time: '12:00 — 00:00' },
    { day: 'الأحد', time: '12:00 — 00:30' },
  ],
  services: ['توصيل', 'تاك أوت', 'تراس', 'حجز طاولة'],
}

export function whatsappLink(message) {
  const base = `https://wa.me/${business.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
