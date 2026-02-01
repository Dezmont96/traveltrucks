# 🚐 TravelTrucks — Веб-додаток для оренди кемперів

**TravelTrucks** — це сучасний фронтенд-додаток для оренди кемперів, створений для мандрівників, які шукають зручний і швидкий спосіб підібрати транспорт для подорожей.

## 🚀 Функціональні можливості

- Головна сторінка з банером
- Каталог кемперів
- Фільтрація за локацією, типом та зручностями
- Пагінація (Load More)
- Обране (збереження в localStorage)
- Детальна сторінка кемпера
- Форма бронювання з валідацією

## 🛠 Технології

Next.js, TypeScript, Zustand, Axios, CSS Modules

## 📦 Запуск проєкту

```bash
git clone https://github.com/Dezmont96/traveltrucks.git
cd travel-trucks
npm install
```

Створіть `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/campers
```

Запуск:

```bash
npm run dev
```

## 🏗 Структура

```
src/
├── app/
├── components/
├── store/
├── lib/
├── types/
```

## 👤 Автор

Dezmont96
