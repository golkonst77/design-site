# Архитектура проекта

## 🏗 Общая архитектура

Проект построен на основе современной клиент-серверной архитектуры с использованием React на фронтенде и Supabase на бэкенде.

```
┌─────────────────────────────────────────────────────────┐
│                    Client (Browser)                      │
│  ┌───────────────────────────────────────────────────┐  │
│  │              React Application                     │  │
│  │  ┌─────────────┐  ┌──────────────┐                │  │
│  │  │   Router    │  │  Components  │                │  │
│  │  │ (React-     │  │  (Pages/UI)  │                │  │
│  │  │  Router)    │  └──────────────┘                │  │
│  │  └─────────────┘                                   │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │         State Management                     │  │  │
│  │  │  - React Query (Server State)                │  │  │
│  │  │  - React Hooks (Local State)                 │  │  │
│  │  │  - React Hook Form (Form State)              │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────┬───────────────────────────────────────┘
                  │
                  │ HTTPS / REST API
                  │
┌─────────────────▼───────────────────────────────────────┐
│                   Supabase Backend                       │
│  ┌──────────────────┐  ┌──────────────────────────┐    │
│  │   PostgreSQL     │  │    Edge Functions         │    │
│  │    Database      │  │  - send-quiz-email        │    │
│  └──────────────────┘  └──────────────────────────┘    │
│  ┌──────────────────┐  ┌──────────────────────────┐    │
│  │  Authentication  │  │    Storage                │    │
│  │   (Auth Module)  │  │  (File Storage)           │    │
│  └──────────────────┘  └──────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

## 🎨 Архитектура фронтенда

### Компонентная структура

Проект использует композиционный подход с разделением на:

1. **Pages** - Компоненты страниц (роуты)
2. **Components** - Переиспользуемые компоненты
3. **UI Components** - Базовые UI элементы из shadcn/ui

```
┌────────────────────────────────────────┐
│            App.tsx (Root)              │
│  ┌──────────────────────────────────┐  │
│  │    BrowserRouter                 │  │
│  │  ┌────────────────────────────┐  │  │
│  │  │  QueryClientProvider       │  │  │
│  │  │  ┌──────────────────────┐  │  │  │
│  │  │  │  TooltipProvider     │  │  │  │
│  │  │  │  - Routes            │  │  │  │
│  │  │  │    - Index           │  │  │  │
│  │  │  │    - Portfolio       │  │  │  │
│  │  │  │    - Services        │  │  │  │
│  │  │  │    - About           │  │  │  │
│  │  │  │    - Contact         │  │  │  │
│  │  │  │    - Quiz            │  │  │  │
│  │  │  │    - NotFound        │  │  │  │
│  │  │  └──────────────────────┘  │  │  │
│  │  └────────────────────────────┘  │  │
│  └──────────────────────────────────┘  │
└────────────────────────────────────────┘
```

### Паттерны проектирования

#### 1. Container/Presentation Pattern
```typescript
// Страница (Container)
const QuizPage = () => {
  const [state, setState] = useState();
  const handleSubmit = async () => { /* логика */ };
  
  return <QuizForm onSubmit={handleSubmit} data={state} />;
};

// Компонент (Presentation)
const QuizForm = ({ onSubmit, data }) => {
  return <form>...</form>;
};
```

#### 2. Compound Components Pattern
```typescript
// Используется в shadcn/ui компонентах
<Accordion>
  <AccordionItem value="item-1">
    <AccordionTrigger>Header</AccordionTrigger>
    <AccordionContent>Content</AccordionContent>
  </AccordionItem>
</Accordion>
```

#### 3. Custom Hooks Pattern
```typescript
// hooks/use-mobile.tsx
export const useMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  // логика определения мобильного устройства
  return isMobile;
};
```

## 🗄 Архитектура данных

### Поток данных

```
User Action
    ↓
Component Event Handler
    ↓
React Hook Form / Local State
    ↓
Validation (Zod)
    ↓
Supabase Client
    ↓
Supabase API
    ↓
PostgreSQL Database / Edge Function
    ↓
Response
    ↓
React Query Cache
    ↓
Component Re-render
```

### Управление состоянием

1. **Серверное состояние** - React Query
   - Кэширование запросов
   - Автоматическое обновление
   - Optimistic updates

2. **Локальное состояние** - React useState/useReducer
   - UI состояние (модальные окна, вкладки)
   - Временные данные

3. **Состояние форм** - React Hook Form
   - Валидация
   - Отслеживание изменений
   - Обработка ошибок

## 🎯 Маршрутизация

### React Router v6 структура

```typescript
<Routes>
  <Route path="/" element={<Index />} />
  <Route path="/portfolio" element={<PortfolioPage />} />
  <Route path="/services" element={<ServicesPage />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path="/contact" element={<ContactPage />} />
  <Route path="/quiz" element={<QuizPage />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

### Навигация
- Декларативная навигация через `<Link>`
- Программная навигация через `useNavigate()`
- Защищенные роуты (при необходимости)

## 🔌 Интеграции

### Supabase Integration

```typescript
// src/integrations/supabase/client.ts
export const supabase = createClient<Database>(
  SUPABASE_URL, 
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      storage: localStorage,
      persistSession: true,
      autoRefreshToken: true,
    }
  }
);
```

### Типизация
- Автоматически генерируемые типы из схемы БД
- Строгая типизация всех API вызовов
- TypeScript для безопасности типов

## 🎨 Стилизация

### Tailwind CSS подход

```
Utility Classes → Component Classes → Custom CSS
```

1. **Utility Classes** - основной подход
```tsx
<div className="flex items-center justify-between p-4 bg-white rounded-lg">
```

2. **Custom Theme** - расширение в `tailwind.config.ts`
```typescript
theme: {
  extend: {
    colors: { /* custom colors */ },
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
      heading: ['Montserrat', 'sans-serif'],
    }
  }
}
```

3. **CSS Variables** - для динамических тем
```css
:root {
  --primary: 222 47% 31%;
  --accent: 45 93% 47%;
}
```

## 🔄 Жизненный цикл компонентов

### Типичный Page Component

```typescript
const PageComponent = () => {
  // 1. Hooks (порядок важен!)
  const navigate = useNavigate();
  const [state, setState] = useState();
  
  // 2. Queries
  const { data, isLoading } = useQuery({
    queryKey: ['key'],
    queryFn: fetchData
  });
  
  // 3. Effects
  useEffect(() => {
    // side effects
  }, [dependencies]);
  
  // 4. Handlers
  const handleSubmit = async () => {
    // логика
  };
  
  // 5. Conditional rendering
  if (isLoading) return <Loading />;
  
  // 6. Main render
  return <div>...</div>;
};
```

## 🚀 Производительность

### Оптимизации

1. **Code Splitting** - динамические импорты
2. **React Query** - кэширование данных
3. **Vite** - быстрая сборка и HMR
4. **Lazy Loading** - отложенная загрузка компонентов
5. **Memoization** - React.memo, useMemo, useCallback

### Bundle Structure

```
dist/
├── assets/
│   ├── index-[hash].js      # Main bundle
│   ├── vendor-[hash].js     # Dependencies
│   └── [route]-[hash].js    # Route chunks
└── index.html
```

## 🔐 Безопасность

1. **Environment Variables** - чувствительные данные в `.env`
2. **Row Level Security (RLS)** - в Supabase
3. **Type Safety** - TypeScript
4. **Input Validation** - Zod schemas
5. **HTTPS** - обязательное использование

## 🧪 Тестирование (рекомендуется)

```
Unit Tests → Integration Tests → E2E Tests
```

Рекомендуемый стек:
- **Vitest** - unit тесты
- **React Testing Library** - компонентные тесты
- **Playwright** - E2E тесты

