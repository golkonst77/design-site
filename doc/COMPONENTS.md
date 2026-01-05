# Документация компонентов

## 📦 Структура компонентов

### Основные компоненты

## 1. Layout Components

### Navbar
**Файл:** `src/components/Navbar.tsx`

Компонент навигационного меню сайта.

**Особенности:**
- Адаптивный дизайн (десктоп/мобильный)
- Навигация между страницами
- Sticky positioning
- Smooth scrolling

**Использование:**
```tsx
<Navbar />
```

### Footer
**Файл:** `src/components/Footer.tsx`

Компонент футера сайта.

**Особенности:**
- Контактная информация
- Ссылки на социальные сети
- Copyright информация
- Навигационные ссылки

**Использование:**
```tsx
<Footer />
```

## 2. Home Page Components

### Hero
**Файл:** `src/components/Hero.tsx`

Главный баннер на домашней странице.

**Структура:**
```tsx
<section>
  {/* Background Image with Overlay */}
  <div className="background" />
  
  {/* Content */}
  <div className="content">
    <badge>Премиальный дизайн интерьеров</badge>
    <h1>Студия дизайна интерьеров VPROEKTE</h1>
    <p>Описание</p>
    
    {/* CTA Buttons */}
    <Button>Получить презентацию</Button>
    <Button>Смотреть портфолио</Button>
    
    {/* Stats */}
    <stats>50+ проектов, 12 лет, 100% клиентов</stats>
  </div>
  
  {/* Scroll Indicator */}
  <div className="scroll-indicator" />
</section>
```

**Особенности:**
- Background image с overlay
- Анимированный badge
- Призывы к действию (CTA)
- Статистика компании
- Scroll indicator

### Portfolio
**Файл:** `src/components/Portfolio.tsx`

Секция с портфолио проектов.

**Особенности:**
- Grid layout для проектов
- Hover эффекты
- Модальные окна с деталями проекта
- Категории проектов

### Services
**Файл:** `src/components/Services.tsx`

Описание услуг студии.

**Особенности:**
- Карточки услуг
- Иконки
- Pricing информация
- Ссылки на детали

### Testimonials
**Файл:** `src/components/Testimonials.tsx`

Отзывы клиентов.

**Особенности:**
- Карусель отзывов
- Рейтинги
- Фото/аватары клиентов
- Цитаты

### Contact
**Файл:** `src/components/Contact.tsx`

Форма обратной связи.

**Особенности:**
- Валидация полей
- Отправка на сервер
- Toast уведомления
- Обработка ошибок

## 3. Page Components

### Index
**Файл:** `src/pages/Index.tsx`

Главная страница сайта - композиция всех секций.

**Структура:**
```tsx
const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Portfolio />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};
```

### QuizPage
**Файл:** `src/pages/QuizPage.tsx`

Интерактивный квиз для подбора дизайн-решений.

**State Structure:**
```typescript
interface QuizData {
  // Step 1
  preferredStyle: string;          // Стиль интерьера
  
  // Step 2
  objectType: string;               // Тип объекта
  
  // Step 3
  projectArea: number;              // Площадь проекта
  
  // Step 4
  designCharacter: string;          // Характер дизайна
  
  // Step 5
  priorities: string[];             // Приоритеты клиента
  
  // Step 6
  name: string;                     // Контактное имя
  email: string;                    // Email
  phone: string;                    // Телефон
  projectDescription: string;       // Описание проекта
  
  // Step 7 (calculated)
  estimatedBudgetMin: number;       // Минимальный бюджет
  estimatedBudgetMax: number;       // Максимальный бюджет
  recommendedPackage: string;       // Рекомендованный пакет
  consentGiven: boolean;            // Согласие на обработку данных
}
```

**Шаги квиза:**

1. **Шаг 1: Preferred Style**
   - Современный, Классический, Минимализм, Лофт, Скандинавский, Эклектика
   - Radio Group

2. **Шаг 2: Object Type**
   - Квартира, Дом, Офис, Ресторан/Кафе, Магазин, Другое
   - Radio Group

3. **Шаг 3: Project Area**
   - Числовой ввод (м²)
   - Input type="number"

4. **Шаг 4: Design Character**
   - Уютный, Стильный, Функциональный, Премиум, Творческий
   - Radio Group

5. **Шаг 5: Priorities**
   - Дизайн, Бюджет, Скорость, Качество материалов, Функциональность, Экологичность
   - Multiple Checkboxes

6. **Шаг 6: Contact Info**
   - Имя, Email, Телефон, Описание проекта
   - Form inputs with validation

7. **Шаг 7: Results**
   - Показ рекомендованного пакета
   - Расчет бюджета
   - Подтверждение согласия на обработку данных

**Логика расчета:**
```typescript
const calculateRecommendation = () => {
  let budgetMin = projectArea * 3000;
  let budgetMax = projectArea * 5000;
  let packageName = "Стандарт";

  if (priorities.includes("Дизайн") || designCharacter === "Премиум") {
    budgetMin = projectArea * 5000;
    budgetMax = projectArea * 8000;
    packageName = "Премиум";
  } else if (priorities.includes("Скорость")) {
    budgetMin = projectArea * 2000;
    budgetMax = projectArea * 3500;
    packageName = "Экспресс";
  }
  
  return { budgetMin, budgetMax, packageName };
};
```

**Интеграция с Supabase:**
```typescript
// Сохранение в БД
const { error } = await supabase
  .from("quiz_submissions")
  .insert(quizData);

// Отправка email
await supabase.functions.invoke("send-quiz-email", {
  body: quizData
});
```

### PortfolioPage
**Файл:** `src/pages/PortfolioPage.tsx`

Полная страница портфолио.

### ServicesPage
**Файл:** `src/pages/ServicesPage.tsx`

Детальная страница услуг.

### AboutPage
**Файл:** `src/pages/AboutPage.tsx`

Информация о компании.

### ContactPage
**Файл:** `src/pages/ContactPage.tsx`

Страница контактов.

### NotFound
**Файл:** `src/pages/NotFound.tsx`

404 страница.

## 4. UI Components (shadcn/ui)

### Button
**Файл:** `src/components/ui/button.tsx`

**Варианты:**
- `default` - основная кнопка
- `secondary` - вторичная кнопка
- `outline` - контурная кнопка
- `ghost` - прозрачная кнопка
- `destructive` - кнопка для деструктивных действий

**Размеры:**
- `sm` - маленькая
- `default` - стандартная
- `lg` - большая

**Использование:**
```tsx
<Button variant="secondary" size="lg">
  Click me
</Button>
```

### Input
**Файл:** `src/components/ui/input.tsx`

Стилизованный input элемент.

```tsx
<Input 
  type="text" 
  placeholder="Введите текст"
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

### Textarea
**Файл:** `src/components/ui/textarea.tsx`

Многострочное текстовое поле.

```tsx
<Textarea 
  placeholder="Описание"
  rows={4}
/>
```

### Label
**Файл:** `src/components/ui/label.tsx`

Метка для полей формы.

```tsx
<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />
```

### Checkbox
**Файл:** `src/components/ui/checkbox.tsx`

Чекбокс элемент.

```tsx
<Checkbox 
  id="terms"
  checked={checked}
  onCheckedChange={setChecked}
/>
```

### RadioGroup
**Файл:** `src/components/ui/radio-group.tsx`

Группа радио-кнопок.

```tsx
<RadioGroup value={value} onValueChange={setValue}>
  <RadioGroupItem value="option1" id="option1" />
  <Label htmlFor="option1">Option 1</Label>
  
  <RadioGroupItem value="option2" id="option2" />
  <Label htmlFor="option2">Option 2</Label>
</RadioGroup>
```

### Progress
**Файл:** `src/components/ui/progress.tsx`

Прогресс бар.

```tsx
<Progress value={75} className="h-2" />
```

### Card
**Файл:** `src/components/ui/card.tsx`

Карточка для контента.

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Content
  </CardContent>
  <CardFooter>
    Footer
  </CardFooter>
</Card>
```

### Dialog
**Файл:** `src/components/ui/dialog.tsx`

Модальное окно.

```tsx
<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Description</DialogDescription>
    </DialogHeader>
    Content
  </DialogContent>
</Dialog>
```

### Toast / Sonner
**Файлы:** `src/components/ui/toast.tsx`, `src/components/ui/sonner.tsx`

Уведомления.

```tsx
import { toast } from "sonner";

// Success
toast.success("Успешно!");

// Error
toast.error("Ошибка!");

// Warning
toast.warning("Предупреждение");

// Info
toast.info("Информация");
```

## 5. Hooks

### use-mobile
**Файл:** `src/hooks/use-mobile.tsx`

Хук для определения мобильного устройства.

```tsx
const isMobile = useMobile();

return (
  <div>
    {isMobile ? <MobileView /> : <DesktopView />}
  </div>
);
```

### use-toast
**Файл:** `src/hooks/use-toast.ts`

Хук для работы с уведомлениями.

```tsx
const { toast } = useToast();

toast({
  title: "Заголовок",
  description: "Описание",
  variant: "default" | "destructive"
});
```

## 📝 Best Practices

### 1. Композиция компонентов
```tsx
// Хорошо
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>

// Плохо
<Card title="Title" content="Content" />
```

### 2. Props drilling
```tsx
// Используйте Context для глубокой передачи
const ThemeContext = createContext();

// Или композицию
<Layout>
  <Content user={user} />
</Layout>
```

### 3. Условный рендеринг
```tsx
// Хорошо
{isLoading && <Spinner />}
{error && <Error message={error} />}
{data && <Content data={data} />}

// Плохо
{isLoading ? <Spinner /> : error ? <Error /> : <Content />}
```

### 4. Именование компонентов
- PascalCase для компонентов
- camelCase для функций и переменных
- UPPER_CASE для констант
- Описательные имена

```tsx
// Хорошо
const UserProfileCard = () => { };
const handleSubmit = () => { };
const MAX_ITEMS = 10;

// Плохо
const userprofilecard = () => { };
const submit = () => { };
const max = 10;
```


