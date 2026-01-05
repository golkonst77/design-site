# ⚡ Быстрый старт

Минимальное руководство для запуска проекта за 5 минут.

---

## 📋 Требования

- ✅ Node.js 18+
- ✅ npm/yarn/pnpm
- ✅ Git

---

## 🚀 3 шага до запуска

### 1️⃣ Клонирование и установка

```bash
# Клонировать репозиторий
git clone <YOUR_GIT_URL>
cd web-scaffolding-studio

# Установить зависимости
npm install
```

### 2️⃣ Настройка окружения

Создайте `.env.local`:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_anon_key
```

**Где взять ключи?**
1. Зайдите на [Supabase Dashboard](https://app.supabase.com/)
2. Settings → API
3. Скопируйте Project URL и anon key

### 3️⃣ Запуск

```bash
npm run dev
```

Откройте http://localhost:8080 🎉

---

## 🗄️ Настройка базы данных

### Вариант 1: Через Supabase Dashboard

1. Откройте [Supabase Dashboard](https://app.supabase.com/)
2. SQL Editor → New Query
3. Скопируйте содержимое `supabase/migrations/20251101131030_b55ef266-4aa5-4eef-9aab-e1a52bef9c03.sql`
4. Выполните запрос

### Вариант 2: Через Supabase CLI

```bash
# Установка CLI (если ещё не установлен)
npm install -g supabase

# Применить миграции
supabase db push
```

---

## ✅ Проверка

Проверьте, что всё работает:

- [ ] Сайт открывается на localhost:8080
- [ ] Навигация между страницами работает
- [ ] Страница квиза `/quiz` загружается
- [ ] Нет ошибок в консоли браузера

---

## 🎯 Что дальше?

### Изучите проект

```bash
# Структура
src/
├── pages/          # Страницы
├── components/     # Компоненты
├── hooks/          # Хуки
└── integrations/   # Supabase

doc/                # Документация
```

### Основные файлы

- `src/App.tsx` - Роутинг
- `src/pages/Index.tsx` - Главная страница
- `src/pages/QuizPage.tsx` - Квиз
- `src/components/` - Компоненты

### Полезные команды

```bash
# Development
npm run dev              # Запуск dev сервера

# Build
npm run build           # Production сборка
npm run preview         # Превью production

# Code Quality
npm run lint            # Проверка кода
npm run lint -- --fix   # Автоисправление
```

---

## 🔧 Частые проблемы

### Порт 8080 занят?

```bash
npm run dev -- --port 3000
```

### Ошибки TypeScript?

```bash
# Перезапустите TypeScript сервер в VS Code
# Ctrl+Shift+P → "TypeScript: Restart TS Server"
```

### Supabase не подключается?

- Проверьте `.env.local`
- Убедитесь, что ключи правильные
- Проверьте интернет-соединение

---

## 📚 Дополнительная документация

**Для разработки:**
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Архитектура проекта
- [COMPONENTS.md](./COMPONENTS.md) - Компоненты
- [API.md](./API.md) - API документация

**Для деплоя:**
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Развертывание
- [DATABASE.md](./DATABASE.md) - База данных

**Для контрибьюторов:**
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Как внести вклад

---

## 🆘 Помощь

Не работает? Создайте Issue на GitHub!

---

**Готово! Приятной разработки! 🎉**


