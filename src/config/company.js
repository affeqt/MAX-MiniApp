import logo from '../assets/logo.svg'

export const company = {
  name: 'MAX Studio',
  tagline: 'Modern communication for ambitious brands',
  description:
    'Мы создаём понятные и эстетичные цифровые встречи для компаний, которые хотят быть ближе к своим клиентам.',
  phone: '+7 (800) 555-19-80',
  email: 'hello@maxstudio.dev',
  address: 'Москва, ул. Тверская, 12, офис 404',
  coordinates: {
    lat: 55.7602,
    lng: 37.6092,
  },
  hours: [
    { day: 'Пн–Пт', time: '09:00 — 21:00' },
    { day: 'Сб', time: '10:00 — 18:00' },
    { day: 'Вс', time: 'Выходной' },
  ],
  website: 'https://maxmessenger.com',
  vk: 'https://vk.com/maxmessenger',
  max: 'https://max.messenger.com',
  logo,
}

export const companyMeta = {
  title: 'MAX Mini App',
  description: 'Современный mini app для контактов, адреса и связи с MAX Studio.',
}
