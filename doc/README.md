# Web Scaffolding Studio - Документация проекта

## 📋 Обзор проекта

**Web Scaffolding Studio** — это современный веб-сайт для студии дизайна интерьеров VPROEKTE. Проект включает в себя лендинг, портфолио, информацию об услугах и интерактивный квиз для подбора дизайн-решений.

## 🎯 Цель проекта

Создание профессионального интернет-присутствия для студии дизайна интерьеров с возможностью:
- Презентации портфолио и услуг
- Генерации лидов через интерактивный квиз
- Сбора заявок от потенциальных клиентов
- Предоставления персонализированных рекомендаций

## 🚀 Основные возможности

### 1. **Главная страница (Landing Page)**
- Hero-секция с призывом к действию
- Портфолио реализованных проектов
- Описание услуг
- Отзывы клиентов
- Форма обратной связи

### 2. **Интерактивный дизайн-квиз**
- 7-шаговый процесс сбора информации о проекте
- Персонализированные рекомендации на основе ответов
- Автоматический расчет примерного бюджета
- Интеграция с Supabase для хранения данных
- Отправка email-уведомлений

### 3. **Страницы сайта**
- `/` - Главная страница
- `/portfolio` - Портфолио проектов
- `/services` - Услуги студии
- `/about` - О компании
- `/contact` - Контакты
- `/quiz` - Интерактивный квиз

## 🛠 Технологический стек

### Frontend
- **React 18.3.1** - JavaScript библиотека для построения пользовательских интерфейсов
- **TypeScript 5.8.3** - Типизированный JavaScript
- **Vite 5.4.19** - Современный сборщик и dev-сервер
- **React Router DOM 6.30.1** - Маршрутизация

### UI Framework
- **Tailwind CSS 3.4.17** - Utility-first CSS фреймворк
- **shadcn/ui** - Библиотека готовых компонентов на базе Radix UI
- **Lucide React** - Иконки

### Backend & Database
- **Supabase 2.78.0** - Backend-as-a-Service
  - PostgreSQL база данных
  - Edge Functions для серверной логики
  - Хранение данных квиза

### State Management & Data Fetching
- **TanStack Query (React Query) 5.83.0** - Управление серверным состоянием
- **React Hook Form 7.61.1** - Управление формами
- **Zod 3.25.76** - Валидация схем

### Дополнительные библиотеки
- **date-fns** - Работа с датами
- **sonner** - Уведомления (toast)
- **recharts** - Графики и визуализация данных
- **embla-carousel** - Карусель

## 📁 Структура проекта

```
web-scaffolding-studio/
├── doc/                          # Документация проекта
├── public/                       # Статические файлы
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── assets/                   # Изображения и медиа
│   ├── components/               # React компоненты
│   │   ├── ui/                   # shadcn/ui компоненты
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Services.tsx
│   │   └── Testimonials.tsx
│   ├── hooks/                    # Пользовательские хуки
│   ├── integrations/
│   │   └── supabase/            # Supabase интеграция
│   ├── lib/                     # Утилиты и вспомогательные функции
│   ├── pages/                   # Страницы приложения
│   │   ├── AboutPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── Index.tsx
│   │   ├── NotFound.tsx
│   │   ├── PortfolioPage.tsx
│   │   ├── QuizPage.tsx
│   │   └── ServicesPage.tsx
│   ├── App.tsx                  # Корневой компонент
│   ├── main.tsx                 # Точка входа
│   └── index.css                # Глобальные стили
├── supabase/
│   ├── functions/               # Edge Functions
│   │   └── send-quiz-email/
│   └── migrations/              # Миграции базы данных
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## 📚 Дополнительная документация

- [Архитектура проекта](./ARCHITECTURE.md)
- [Компоненты](./COMPONENTS.md)
- [Руководство по установке](./SETUP.md)
- [База данных](./DATABASE.md)
- [Развертывание](./DEPLOYMENT.md)
- [Функционал](./FEATURES.md)

## 👥 Команда

Проект разработан с использованием платформы Lovable.dev

## 📄 Лицензия

Проект является частной разработкой для студии дизайна интерьеров VPROEKTE.

## 🔗 Полезные ссылки

- [Lovable Project](https://lovable.dev/projects/024f4d4b-09ed-4495-8cfa-71ea649f762f)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Supabase Documentation](https://supabase.com/docs)

