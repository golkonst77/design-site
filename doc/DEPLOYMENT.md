# Руководство по развертыванию

## 🚀 Обзор

Это руководство описывает различные способы развертывания проекта в production окружение.

## 📋 Предварительные требования

### Перед развертыванием

1. ✅ Проект собирается без ошибок (`npm run build`)
2. ✅ Все тесты проходят (если настроены)
3. ✅ База данных настроена и миграции применены
4. ✅ Environment variables настроены
5. ✅ Supabase Edge Functions развернуты

## 🎯 Способы развертывания

### 1. Lovable Platform (Рекомендуется)

Проект изначально создан на платформе Lovable и может быть развернут в один клик.

#### Шаги:

1. Откройте [Lovable Project](https://lovable.dev/projects/024f4d4b-09ed-4495-8cfa-71ea649f762f)
2. Нажмите **Share → Publish**
3. Следуйте инструкциям на экране
4. Получите URL вашего сайта

#### Преимущества:
- ✅ Автоматическое развертывание при push в main
- ✅ Бесплатный SSL сертификат
- ✅ CDN
- ✅ Preview deployments для pull requests
- ✅ Простая настройка custom domain

#### Custom Domain на Lovable:

1. Перейдите в **Project → Settings → Domains**
2. Нажмите **Connect Domain**
3. Следуйте инструкциям для настройки DNS
4. Подождите проверки (обычно 5-10 минут)

### 2. Vercel

#### Автоматическое развертывание через Git

1. Создайте аккаунт на [Vercel](https://vercel.com)
2. Установите Vercel CLI:
```bash
npm i -g vercel
```

3. Подключите репозиторий:
```bash
vercel login
vercel
```

4. Следуйте инструкциям в терминале

#### Ручное развертывание

```bash
# Сборка проекта
npm run build

# Развертывание
vercel --prod
```

#### Настройка Environment Variables

В Vercel Dashboard:
1. Перейдите в **Settings → Environment Variables**
2. Добавьте:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
```

#### vercel.json (опционально)

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 3. Netlify

#### Через Git

1. Войдите на [Netlify](https://netlify.com)
2. Нажмите **Add new site → Import an existing project**
3. Подключите GitHub репозиторий
4. Настройте build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Добавьте environment variables
6. Нажмите **Deploy site**

#### Через CLI

```bash
# Установка Netlify CLI
npm i -g netlify-cli

# Логин
netlify login

# Инициализация
netlify init

# Развертывание
netlify deploy --prod
```

#### netlify.toml

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

### 4. GitHub Pages

#### Настройка

1. Установите `gh-pages`:
```bash
npm install -D gh-pages
```

2. Добавьте в `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://username.github.io/repo-name"
}
```

3. Обновите `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/repo-name/', // имя репозитория
  // ... остальная конфигурация
});
```

4. Разверните:
```bash
npm run deploy
```

5. Настройте GitHub Pages:
   - Репозиторий → Settings → Pages
   - Source: **gh-pages branch**

### 5. Docker

#### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### nginx.conf

```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Кэширование статических файлов
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### docker-compose.yml

```yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "80:80"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

#### Команды

```bash
# Сборка образа
docker build -t web-scaffolding-studio .

# Запуск контейнера
docker run -p 80:80 web-scaffolding-studio

# Или через docker-compose
docker-compose up -d
```

### 6. VPS/Dedicated Server

#### Через Nginx

1. **Сборка проекта:**
```bash
npm run build
```

2. **Загрузка на сервер:**
```bash
scp -r dist/* user@your-server:/var/www/your-site
```

3. **Настройка Nginx:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/your-site;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
}
```

4. **SSL сертификат (Let's Encrypt):**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

## 🔒 SSL/HTTPS

### Способы получения SSL

1. **Let's Encrypt (бесплатно)**
```bash
certbot --nginx -d yourdomain.com
```

2. **Cloudflare (бесплатно)**
   - Добавьте сайт в Cloudflare
   - Измените NS записи у регистратора
   - Включите SSL/TLS (Full)

3. **Платный SSL сертификат**
   - Купите у регистратора или CA
   - Установите через панель хостинга

## 🌍 Environment Variables

### Production переменные

```bash
# .env.production
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_production_key
VITE_APP_ENV=production
```

### Безопасность

⚠️ **Важно:**
- Используйте разные ключи для dev/prod
- Никогда не коммитьте `.env` файлы
- Используйте секреты платформы (Vercel Secrets, GitHub Secrets)

### Добавление в CI/CD

**GitHub Actions:**
```yaml
env:
  VITE_SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
  VITE_SUPABASE_PUBLISHABLE_KEY: ${{ secrets.SUPABASE_KEY }}
```

**Vercel:**
```bash
vercel env add VITE_SUPABASE_URL production
```

## 🚦 CI/CD Pipeline

### GitHub Actions

Создайте `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

      - name: Build
        run: npm run build
        env:
          VITE_SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
          VITE_SUPABASE_PUBLISHABLE_KEY: ${{ secrets.SUPABASE_KEY }}

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## 📊 Post-Deployment проверки

### Checklist

- [ ] Сайт открывается по URL
- [ ] Все страницы работают
- [ ] Форма квиза отправляется
- [ ] Данные сохраняются в Supabase
- [ ] Email уведомления приходят
- [ ] Стили применяются корректно
- [ ] Изображения загружаются
- [ ] SSL сертификат активен
- [ ] Мобильная версия работает
- [ ] Console не содержит ошибок

### Инструменты проверки

```bash
# Lighthouse audit
npm i -g lighthouse
lighthouse https://your-site.com --view

# Проверка broken links
npm i -g broken-link-checker
blc https://your-site.com -ro

# Load testing
npm i -g loadtest
loadtest -c 10 -n 100 https://your-site.com
```

## 🔄 Rollback

### Vercel
```bash
# Список деплоев
vercel ls

# Откат к предыдущей версии
vercel rollback [deployment-url]
```

### Netlify
```bash
# Список деплоев
netlify deploy:list

# Откат через UI
# Site → Deploys → [выбрать деплой] → Publish deploy
```

## 📈 Мониторинг

### Рекомендуемые сервисы

1. **Google Analytics** - аналитика посещаемости
2. **Sentry** - отслеживание ошибок
3. **Vercel Analytics** - производительность
4. **UptimeRobot** - мониторинг доступности

### Установка Sentry

```bash
npm install @sentry/react
```

```typescript
// src/main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: import.meta.env.MODE,
  integrations: [
    new Sentry.BrowserTracing(),
    new Sentry.Replay(),
  ],
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});
```

## 🔍 Performance оптимизация

### Build оптимизация

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
```

### Компрессия

```nginx
# nginx.conf
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_comp_level 6;
gzip_types text/plain text/css text/xml text/javascript 
           application/x-javascript application/xml+rss 
           application/javascript application/json;
```

## 🌐 CDN

### Cloudflare

1. Добавьте сайт в Cloudflare
2. Измените NS на серверах регистратора
3. Включите:
   - Auto Minify (CSS, JS, HTML)
   - Brotli compression
   - Rocket Loader (опционально)

### Vercel CDN

Автоматически включен при использовании Vercel.

## 📝 Troubleshooting

### Проблема: Blank page after deployment

**Решение:**
```typescript
// Проверьте base в vite.config.ts
export default defineConfig({
  base: './', // или правильный путь
});
```

### Проблема: 404 на роутах

**Решение:**
Убедитесь, что настроен SPA fallback:

```nginx
# nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

```json
// Vercel (vercel.json)
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Проблема: Environment variables не работают

**Решение:**
- Проверьте префикс `VITE_`
- Пересоберите проект
- Проверьте настройки платформы

## 🎉 Готово!

После успешного развертывания ваш сайт доступен по URL и готов к использованию!

## 🔗 Полезные ссылки

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)
- [Nginx Configuration](https://nginx.org/en/docs/)


