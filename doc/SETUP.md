# Руководство по установке и настройке

## 📋 Требования

### Системные требования
- **Node.js**: версия 18.x или выше
- **npm**: версия 9.x или выше (или другой пакетный менеджер)
- **Git**: для клонирования репозитория

### Рекомендуемые инструменты
- **VS Code** - с расширениями:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript and JavaScript Language Features

## 🚀 Установка проекта

### 1. Клонирование репозитория

```bash
# Клонируйте репозиторий
git clone <YOUR_GIT_URL>

# Перейдите в директорию проекта
cd web-scaffolding-studio
```

### 2. Установка зависимостей

```bash
# Установка через npm
npm install

# Или через yarn
yarn install

# Или через pnpm
pnpm install

# Или через bun
bun install
```

## ⚙️ Настройка окружения

### 1. Переменные окружения

Создайте файл `.env.local` в корне проекта:

```bash
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key

# Optional: Development settings
VITE_APP_ENV=development
```

### 2. Получение Supabase ключей

1. Зайдите на [Supabase Dashboard](https://app.supabase.com/)
2. Выберите ваш проект (или создайте новый)
3. Перейдите в Settings → API
4. Скопируйте:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon/public key** → `VITE_SUPABASE_PUBLISHABLE_KEY`

### 3. Настройка базы данных

Выполните миграцию базы данных:

```bash
# Если у вас установлен Supabase CLI
supabase db push

# Или выполните SQL вручную через Supabase Dashboard
# SQL Editor → New Query → вставьте содержимое из:
# supabase/migrations/20251101131030_b55ef266-4aa5-4eef-9aab-e1a52bef9c03.sql
```

## 🏃 Запуск проекта

### Development режим

```bash
# Запуск development сервера
npm run dev

# Сервер запустится на http://localhost:8080
```

Приложение автоматически откроется в браузере и будет перезагружаться при изменениях кода.

### Production build

```bash
# Создание production сборки
npm run build

# Предварительный просмотр production сборки
npm run preview
```

### Development build

```bash
# Создание development сборки (без минификации)
npm run build:dev
```

## 🔍 Проверка кода

### Линтинг

```bash
# Запуск ESLint
npm run lint

# Автоматическое исправление проблем
npm run lint -- --fix
```

## 📁 Структура файлов конфигурации

### package.json
Основной файл конфигурации проекта с зависимостями и скриптами.

### vite.config.ts
```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
```

### tsconfig.json
Конфигурация TypeScript для проверки типов и компиляции.

### tailwind.config.ts
```typescript
export default {
  darkMode: ["class"],
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: { /* custom colors */ },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
```

### eslint.config.js
Конфигурация ESLint для проверки качества кода.

### postcss.config.js
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### components.json
Конфигурация shadcn/ui компонентов.

## 🐛 Решение проблем

### Проблема: "Cannot find module '@/...'"

**Решение:**
```bash
# Проверьте, что alias настроен в vite.config.ts
# Перезапустите TypeScript сервер в VS Code:
# Ctrl+Shift+P → TypeScript: Restart TS Server
```

### Проблема: Ошибки TypeScript

**Решение:**
```bash
# Проверьте версию TypeScript
npm list typescript

# Переустановите зависимости
rm -rf node_modules package-lock.json
npm install
```

### Проблема: Ошибки Supabase

**Решение:**
```bash
# Проверьте .env.local файл
# Убедитесь, что ключи правильные
# Проверьте, что таблица quiz_submissions создана
```

### Проблема: Порт 8080 занят

**Решение:**
```bash
# Измените порт в vite.config.ts или используйте другой порт
npm run dev -- --port 3000
```

### Проблема: Tailwind стили не применяются

**Решение:**
```bash
# Проверьте, что файлы включены в content в tailwind.config.ts
# Перезапустите dev сервер
# Проверьте, что импортирован index.css в main.tsx
```

## 🔐 Безопасность

### Важно:
1. **Никогда** не коммитьте `.env.local` файл
2. Добавьте в `.gitignore`:
```
# Environment variables
.env.local
.env.development.local
.env.test.local
.env.production.local
```

3. Используйте разные ключи для development и production
4. Регулярно обновляйте зависимости:
```bash
npm outdated
npm update
```

## 📦 Дополнительные зависимости

### Добавление новых shadcn/ui компонентов

```bash
# Установка через CLI (если настроен)
npx shadcn-ui@latest add [component-name]

# Например:
npx shadcn-ui@latest add dropdown-menu
```

### Добавление новых пакетов

```bash
# Production зависимость
npm install package-name

# Development зависимость
npm install -D package-name

# Не забудьте указать версию
npm install package-name@^1.0.0
```

## 🎨 Кастомизация

### Изменение темы

Отредактируйте `src/index.css`:

```css
:root {
  --primary: 222 47% 31%;     /* Основной цвет */
  --secondary: 43 96% 56%;    /* Вторичный цвет */
  --accent: 45 93% 47%;       /* Акцентный цвет */
  /* ... другие цвета */
}
```

### Изменение шрифтов

1. Добавьте шрифты в `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap" rel="stylesheet">
```

2. Обновите `tailwind.config.ts`:
```typescript
fontFamily: {
  sans: ['YourFont', 'sans-serif'],
}
```

## 📚 Следующие шаги

1. Изучите [Архитектуру проекта](./ARCHITECTURE.md)
2. Ознакомьтесь с [Компонентами](./COMPONENTS.md)
3. Настройте [Базу данных](./DATABASE.md)
4. Подготовьтесь к [Развертыванию](./DEPLOYMENT.md)

## 🆘 Получение помощи

- 📖 [Документация Vite](https://vitejs.dev/)
- 📖 [Документация React](https://react.dev/)
- 📖 [Документация Tailwind CSS](https://tailwindcss.com/)
- 📖 [Документация shadcn/ui](https://ui.shadcn.com/)
- 📖 [Документация Supabase](https://supabase.com/docs)


