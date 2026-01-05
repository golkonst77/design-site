# Функционал проекта

## 🎯 Основные функции

### 1. Главная страница (Landing Page)

#### Hero Section
**Описание:** Первый экран с главным сообщением и призывом к действию.

**Элементы:**
- 🎨 Фоновое изображение с overlay эффектом
- 📛 Badge "Премиальный дизайн интерьеров" с анимацией
- 📝 Заголовок с названием студии "VPROEKTE"
- 📊 Статистика компании:
  - 50+ реализованных проектов
  - 12 лет опыта
  - 100% довольных клиентов
- 🔘 CTA кнопки:
  - "Получить презентацию"
  - "Смотреть портфолио"
- ⬇️ Scroll indicator с анимацией

**Технические особенности:**
```typescript
// Адаптивные размеры текста
fontSize: 'clamp(32px, 5vw, 48px)'

// Background с оверлеем
<div style={{ backgroundImage: `url(${heroImage})` }}>
  <div style={{ backgroundColor: 'rgba(45, 62, 80, 0.6)' }} />
</div>

// Анимации
className="animate-fade-in"
className="animate-pulse"
className="animate-bounce"
```

#### Portfolio Section
**Описание:** Демонстрация реализованных проектов.

**Функционал:**
- 🖼️ Grid layout с карточками проектов
- 🔍 Hover эффекты на изображениях
- 🏷️ Категории проектов (Квартиры, Дома, Офисы)
- 📱 Адаптивная сетка (1/2/3 колонки)
- 🔗 Переход на детальную страницу портфолио

#### Services Section
**Описание:** Описание предоставляемых услуг.

**Услуги:**
- 📐 Дизайн-проект интерьера
- 🏗️ Авторский надзор
- 🎨 Декорирование и стайлинг
- 🛋️ Подбор мебели и материалов
- 💡 Световые решения
- 🌿 Ландшафтный дизайн

**Для каждой услуги:**
- Иконка
- Название
- Краткое описание
- Ссылка на детали

#### Testimonials Section
**Описание:** Отзывы довольных клиентов.

**Элементы:**
- 👤 Аватар клиента
- ⭐ Рейтинг (5 звезд)
- 💬 Текст отзыва
- 📛 Имя и проект клиента
- ◀️ ▶️ Навигация по отзывам (карусель)

#### Contact Section
**Описание:** Форма обратной связи.

**Поля формы:**
- 📝 Имя (обязательное)
- 📧 Email (обязательное, валидация)
- 📱 Телефон (обязательное)
- 💬 Сообщение (опционально)

**Валидация:**
```typescript
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Минимум 2 символа"),
  email: z.string().email("Некорректный email"),
  phone: z.string().min(10, "Некорректный телефон"),
  message: z.string().optional(),
});
```

**После отправки:**
- ✅ Toast уведомление об успехе
- 🔄 Очистка формы
- 💾 Сохранение в Supabase (опционально)

---

### 2. Интерактивный дизайн-квиз

**Путь:** `/quiz`

**Цель:** Подбор оптимального дизайн-решения на основе предпочтений клиента.

#### Структура квиза

**7 шагов с прогресс-баром:**

```
Шаг 1 ──> Шаг 2 ──> Шаг 3 ──> Шаг 4 ──> Шаг 5 ──> Шаг 6 ──> Шаг 7
 14%       29%       43%       57%       71%       86%       100%
```

#### Шаг 1: Предпочитаемый стиль

**Вопрос:** "Какой стиль вам нравится?"

**Варианты:**
- ☑️ Современный
- ☑️ Классический
- ☑️ Минимализм
- ☑️ Лофт
- ☑️ Скандинавский
- ☑️ Эклектика

**Тип ввода:** Radio Group (один выбор)

**Валидация:** Обязательное поле

#### Шаг 2: Тип объекта

**Вопрос:** "Тип объекта"

**Варианты:**
- 🏠 Квартира
- 🏡 Дом
- 🏢 Офис
- ☕ Ресторан/Кафе
- 🛍️ Магазин
- ❓ Другое

**Тип ввода:** Radio Group

**Валидация:** Обязательное поле

#### Шаг 3: Площадь проекта

**Вопрос:** "Площадь проекта (м²)"

**Тип ввода:** Number Input

**Валидация:**
- Минимум 1 м²
- Только числа
- Обязательное поле

**Использование:** Для расчета бюджета

```typescript
// Формула расчета
budgetMin = projectArea * pricePerSqm_min;
budgetMax = projectArea * pricePerSqm_max;
```

#### Шаг 4: Характер дизайна

**Вопрос:** "Характер дизайна"

**Варианты:**
- 🏠 Уютный
- ✨ Стильный
- ⚙️ Функциональный
- 💎 Премиум
- 🎨 Творческий

**Тип ввода:** Radio Group

**Валидация:** Обязательное поле

**Влияние:** Влияет на рекомендацию пакета

#### Шаг 5: Приоритеты

**Вопрос:** "Что для вас важнее всего?"

**Подсказка:** "Выберите несколько вариантов"

**Варианты:**
- 🎨 Дизайн
- 💰 Бюджет
- ⚡ Скорость
- 🏆 Качество материалов
- ⚙️ Функциональность
- 🌿 Экологичность

**Тип ввода:** Multiple Checkboxes

**Валидация:** Минимум 1 выбор

**Логика:**
```typescript
if (priorities.includes("Дизайн") || designCharacter === "Премиум") {
  packageName = "Премиум";
  priceRange = "5000-8000 ₽/м²";
} else if (priorities.includes("Скорость")) {
  packageName = "Экспресс";
  priceRange = "2000-3500 ₽/м²";
} else {
  packageName = "Стандарт";
  priceRange = "3000-5000 ₽/м²";
}
```

#### Шаг 6: Контактная информация

**Вопрос:** "Контактная информация"

**Поля:**
- 📝 Имя * (обязательное)
- 📧 Email * (обязательное, валидация email)
- 📱 Телефон * (обязательное, формат +7)
- 💬 Описание проекта (опционально, textarea)

**Валидация:**
```typescript
const isValid = 
  quizData.name.length > 0 &&
  /\S+@\S+\.\S+/.test(quizData.email) &&
  quizData.phone.length >= 10;
```

#### Шаг 7: Результат

**Отображение результатов:**

**1. Рекомендованный пакет (карточка с градиентом)**
```
┌─────────────────────────────────┐
│  Рекомендованный пакет          │
│                                 │
│  ★ ПРЕМИУМ ★                    │
│                                 │
│  Примерный бюджет:              │
│  500,000 - 800,000 ₽            │
└─────────────────────────────────┘
```

**2. Детали проекта (таблица)**
- Стиль: [выбранный стиль]
- Тип объекта: [выбранный тип]
- Площадь: [число] м²
- Характер: [выбранный характер]
- Приоритеты: [список через запятую]

**3. Чекбокс согласия**
```
☐ Я даю согласие на обработку персональных данных 
  и получение информации о проекте
```

**4. Кнопка отправки**
```typescript
<Button 
  onClick={handleSubmit}
  disabled={!consentGiven || isSubmitting}
>
  {isSubmitting ? "Отправка..." : "Отправить заявку"}
</Button>
```

#### Навигация по квизу

**Кнопки:**
- ⬅️ "Назад" - переход к предыдущему шагу
- ➡️ "Далее" - переход к следующему шагу
- ✉️ "Отправить заявку" - на последнем шаге

**Логика кнопки "Далее":**
```typescript
const canProceed = () => {
  switch (currentStep) {
    case 1: return preferredStyle !== "";
    case 2: return objectType !== "";
    case 3: return projectArea > 0;
    case 4: return designCharacter !== "";
    case 5: return priorities.length > 0;
    case 6: return name && email && phone;
    default: return true;
  }
};
```

#### Сохранение данных

**1. В Supabase:**
```typescript
const { error } = await supabase
  .from("quiz_submissions")
  .insert({
    preferred_style: quizData.preferredStyle,
    object_type: quizData.objectType,
    project_area: quizData.projectArea,
    design_character: quizData.designCharacter,
    priorities: quizData.priorities,
    name: quizData.name,
    email: quizData.email,
    phone: quizData.phone,
    project_description: quizData.projectDescription,
    estimated_budget_min: quizData.estimatedBudgetMin,
    estimated_budget_max: quizData.estimatedBudgetMax,
    recommended_package: quizData.recommendedPackage,
    consent_given: quizData.consentGiven,
  });
```

**2. Отправка email уведомления:**
```typescript
await supabase.functions.invoke("send-quiz-email", {
  body: {
    name: quizData.name,
    email: quizData.email,
    phone: quizData.phone,
    recommendedPackage: quizData.recommendedPackage,
    estimatedBudgetMin: quizData.estimatedBudgetMin,
    estimatedBudgetMax: quizData.estimatedBudgetMax,
    // ... остальные данные
  }
});
```

**3. Обратная связь:**
```typescript
// При успехе
toast.success("Спасибо! Мы свяжемся с вами в ближайшее время");
setTimeout(() => navigate("/"), 2000);

// При ошибке
toast.error("Произошла ошибка. Попробуйте еще раз");
```

---

### 3. Страницы сайта

#### Portfolio Page (`/portfolio`)

**Функционал:**
- 🖼️ Полная галерея проектов
- 🏷️ Фильтры по категориям
- 🔍 Поиск по названию
- 📊 Сортировка (новые, популярные)
- 🎭 Lightbox для просмотра изображений

#### Services Page (`/services`)

**Функционал:**
- 📋 Детальное описание каждой услуги
- 💰 Прайс-лист
- ⏱️ Сроки выполнения
- 📦 Что входит в услугу
- 🎯 Кому подходит
- ✅ Примеры работ

#### About Page (`/about`)

**Разделы:**
- 🏢 О компании
- 👥 Команда
- 🏆 Достижения и награды
- 🎓 Сертификаты
- 📈 История компании
- 🌟 Миссия и ценности

#### Contact Page (`/contact`)

**Элементы:**
- 📍 Адрес офиса
- 📞 Телефоны
- 📧 Email
- ⏰ Часы работы
- 🗺️ Карта (Google Maps/Yandex Maps)
- 📝 Форма обратной связи
- 📱 Социальные сети

---

### 4. UI/UX Особенности

#### Адаптивный дизайн

**Breakpoints:**
```typescript
// Tailwind breakpoints
sm: '640px'   // Mobile large
md: '768px'   // Tablet
lg: '1024px'  // Desktop
xl: '1280px'  // Desktop large
2xl: '1400px' // Desktop XL
```

**Адаптация элементов:**
```tsx
// Колонки
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Отступы
className="px-4 md:px-6 lg:px-8"

// Текст
className="text-base md:text-lg lg:text-xl"
```

#### Анимации

**Tailwind animations:**
- `animate-fade-in` - плавное появление
- `animate-slide-in` - скольжение слева
- `animate-pulse` - пульсация
- `animate-bounce` - отскок

**Custom transitions:**
```css
.transition-smooth {
  transition: all 0.3s ease-in-out;
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}
```

#### Цветовая схема

**Основные цвета:**
```css
--primary: hsl(222, 47%, 31%)      /* #2D3E50 - темно-синий */
--secondary: hsl(43, 96%, 56%)     /* #F4B41B - золотой */
--accent: hsl(45, 93%, 47%)        /* #EDA516 - оранжевый */
--muted: hsl(210, 40%, 96%)        /* #F1F5F9 - светло-серый */
--foreground: hsl(222, 47%, 11%)   /* #0F1419 - почти черный */
```

#### Типографика

**Шрифты:**
- **Sans-serif:** Inter - для основного текста
- **Heading:** Montserrat - для заголовков

**Размеры:**
```typescript
// Заголовки
h1: clamp(32px, 5vw, 48px)
h2: clamp(28px, 4vw, 36px)
h3: clamp(24px, 3vw, 32px)

// Текст
body: 16px (base)
small: 14px
```

#### Toast уведомления

**Типы:**
```typescript
// Success
toast.success("Успешно отправлено!");

// Error
toast.error("Произошла ошибка");

// Warning
toast.warning("Проверьте данные");

// Info
toast.info("Информация сохранена");
```

**Позиция:** Справа вверху
**Длительность:** 4 секунды
**Анимация:** Slide-in from right

---

### 5. Производительность

#### Оптимизации

**1. Code Splitting:**
```typescript
// Ленивая загрузка страниц
const QuizPage = lazy(() => import('./pages/QuizPage'));

<Suspense fallback={<Loading />}>
  <QuizPage />
</Suspense>
```

**2. Image Optimization:**
- WebP формат для изображений
- Lazy loading для изображений ниже fold
- Responsive images

**3. Bundle Optimization:**
- Vite автоматически разделяет vendor код
- Tree-shaking неиспользуемого кода
- Минификация в production

**4. Кэширование:**
- React Query для кэширования запросов
- Service Worker (опционально)
- Browser cache для статических файлов

---

### 6. SEO

#### Meta Tags

```html
<head>
  <title>VPROEKTE - Студия дизайна интерьеров</title>
  <meta name="description" content="Премиальный дизайн интерьеров. 50+ проектов, 12 лет опыта." />
  <meta name="keywords" content="дизайн интерьера, дизайн квартиры, ремонт" />
  
  <!-- Open Graph -->
  <meta property="og:title" content="VPROEKTE - Студия дизайна интерьеров" />
  <meta property="og:description" content="Премиальный дизайн интерьеров" />
  <meta property="og:image" content="/og-image.jpg" />
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
</head>
```

#### robots.txt

```txt
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

---

### 7. Accessibility

**Реализовано:**
- ♿ ARIA labels
- ⌨️ Keyboard navigation
- 🎨 Контрастные цвета (WCAG AA)
- 🔤 Semantic HTML
- 📱 Touch-friendly (44px минимум)
- 🔊 Screen reader support

**Пример:**
```tsx
<button 
  aria-label="Отправить форму"
  aria-describedby="form-description"
>
  Отправить
</button>
```

---

## 🎉 Итог

Проект представляет собой полнофункциональный веб-сайт для студии дизайна интерьеров с:
- ✅ Современным адаптивным дизайном
- ✅ Интерактивным квизом для генерации лидов
- ✅ Интеграцией с Supabase
- ✅ Email уведомлениями
- ✅ Высокой производительностью
- ✅ SEO оптимизацией
- ✅ Доступностью (Accessibility)


