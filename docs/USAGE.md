# Документация по Mini App

Этот проект — готовый Mini App для MAX Messenger на React 19 + Vite + JavaScript + Tailwind CSS.

## 1. Быстрый старт

Установите зависимости:

```bash
npm install
```

Запустите локально:

```bash
npm run dev
```

Соберите проект для продакшена:

```bash
npm run build
```

## 2. Где менять данные компании

Все данные компании хранятся в одном месте:

- [src/config/company.js](../src/config/company.js)

Здесь можно заменить:

- название
- описание
- телефон
- email
- адрес
- координаты
- часы работы
- сайт
- VK
- MAX Messenger
- логотип

Пример:

```js
export const company = {
  name: 'MAX Studio',
  tagline: 'Modern communication for ambitious brands',
  description: 'Короткое описание компании',
  phone: '+7 (999) 000-00-00',
  email: 'hello@example.com',
  address: 'Москва, ул. Примерная, 1',
  hours: [
    { day: 'Пн–Пт', time: '09:00 — 21:00' },
  ],
}
```

## 3. Как создавать карточки для организаций

Для создания карточек организаций лучше хранить данные в отдельном конфиге, например:

- [src/config/organizations.js](../src/config/organizations.js)

Пример структуры данных:

```js
export const organizations = [
  {
    id: 1,
    name: 'Название организации',
    description: 'Краткое описание',
    phone: '+7 (999) 000-00-00',
    email: 'contact@example.com',
    address: 'Москва, ул. Примерная, 1',
    website: 'https://example.com',
    max: 'https://max.messenger.com',
  },
]
```

После этого карточки можно отрисовывать в [src/App.jsx](../src/App.jsx) через `map()`.

### Базовый шаблон рендера

```jsx
{organizations.map((org) => (
  <SectionCard key={org.id} title={org.name} description={org.description} icon={MapPin}>
    <ActionButton href={`tel:${org.phone}`} label="Позвонить" icon={Phone} />
  </SectionCard>
))}
```

## 4. Как добавлять новые карточки в интерфейс

Проект уже разделён на переиспользуемые компоненты:

- [src/components/SectionCard.jsx](../src/components/SectionCard.jsx) — обёртка для карточки
- [src/components/ActionButton.jsx](../src/components/ActionButton.jsx) — кнопка с иконкой и hover/active состояниями
- [src/components/WorkingHours.jsx](../src/components/WorkingHours.jsx) — блок часов работы
- [src/components/FloatingContactButton.jsx](../src/components/FloatingContactButton.jsx) — нижняя кнопка связи

Чтобы добавить новую карточку:

1. Подготовьте данные в конфиге.
2. Импортируйте нужный компонент в [src/App.jsx](../src/App.jsx).
3. Добавьте карточку в JSX с помощью `SectionCard`.
4. При необходимости подключите новые иконки из `lucide-react`.

## 5. Как менять стиль и тему

Основные стили находятся в:

- [src/index.css](../src/index.css)

Здесь уже настроены:

- Tailwind CSS
- адаптивная сетка
- тёмная тема через `prefers-color-scheme`
- плавные переходы

## 6. PWA и SEO

Подготовка для установки на устройство и индексации:

- [public/manifest.json](../public/manifest.json)
- [index.html](../index.html)
- [public/favicon.svg](../public/favicon.svg)
- [public/og-image.svg](../public/og-image.svg)

## 7. Деплой на Vercel

1. Подключите репозиторий к Vercel.
2. Выберите папку проекта.
3. Vercel автоматически определит Vite-приложение.
4. Нажмите Deploy.

## 8. Рекомендации по расширению

Для следующего шага можно:

- добавить список организаций с карточками
- сделать отдельную страницу для каждой организации
- добавить фильтр по категории или городу
- подключить карту с метками
- добавить CMS или JSON-файл для данных
