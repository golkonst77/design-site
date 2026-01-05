# База данных и Supabase

## 🗄 Обзор базы данных

Проект использует **Supabase** как Backend-as-a-Service с PostgreSQL базой данных.

## 📊 Схема базы данных

### Таблица: quiz_submissions

Хранит данные заявок из дизайн-квиза.

```sql
CREATE TABLE public.quiz_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  preferred_style TEXT NOT NULL,
  object_type TEXT NOT NULL,
  project_area INTEGER NOT NULL,
  design_character TEXT NOT NULL,
  priorities JSONB NOT NULL DEFAULT '[]'::jsonb,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  project_description TEXT,
  estimated_budget_min INTEGER NOT NULL,
  estimated_budget_max INTEGER NOT NULL,
  recommended_package TEXT NOT NULL,
  consent_given BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
```

#### Описание полей

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | UUID | Уникальный идентификатор (Primary Key) |
| `preferred_style` | TEXT | Предпочитаемый стиль интерьера |
| `object_type` | TEXT | Тип объекта (квартира, дом, офис) |
| `project_area` | INTEGER | Площадь проекта в м² |
| `design_character` | TEXT | Характер дизайна |
| `priorities` | JSONB | Массив приоритетов клиента |
| `name` | TEXT | Имя клиента |
| `email` | TEXT | Email клиента |
| `phone` | TEXT | Телефон клиента |
| `project_description` | TEXT | Описание проекта (опционально) |
| `estimated_budget_min` | INTEGER | Минимальный бюджет |
| `estimated_budget_max` | INTEGER | Максимальный бюджет |
| `recommended_package` | TEXT | Рекомендованный пакет услуг |
| `consent_given` | BOOLEAN | Согласие на обработку данных |
| `created_at` | TIMESTAMP | Дата и время создания |

#### Примеры значений

**preferred_style:**
- "Современный"
- "Классический"
- "Минимализм"
- "Лофт"
- "Скандинавский"
- "Эклектика"

**object_type:**
- "Квартира"
- "Дом"
- "Офис"
- "Ресторан/Кафе"
- "Магазин"
- "Другое"

**design_character:**
- "Уютный"
- "Стильный"
- "Функциональный"
- "Премиум"
- "Творческий"

**priorities (JSONB array):**
```json
["Дизайн", "Бюджет", "Скорость", "Качество материалов", "Функциональность", "Экологичность"]
```

**recommended_package:**
- "Экспресс" (2000-3500 ₽/м²)
- "Стандарт" (3000-5000 ₽/м²)
- "Премиум" (5000-8000 ₽/м²)

### Индексы

```sql
-- Индекс для быстрого поиска по email
CREATE INDEX idx_quiz_submissions_email 
ON public.quiz_submissions(email);

-- Индекс для сортировки по дате создания
CREATE INDEX idx_quiz_submissions_created_at 
ON public.quiz_submissions(created_at DESC);
```

## 🔐 Row Level Security (RLS)

### Политики безопасности

```sql
-- Включение RLS
ALTER TABLE public.quiz_submissions ENABLE ROW LEVEL SECURITY;

-- Политика 1: Любой может создать заявку (публичный квиз)
CREATE POLICY "Anyone can submit quiz results"
ON public.quiz_submissions
FOR INSERT
TO public
WITH CHECK (true);

-- Политика 2: Чтение всех заявок разрешено (для admin dashboard)
CREATE POLICY "Users can view submissions with their email"
ON public.quiz_submissions
FOR SELECT
TO public
USING (true);
```

### Рекомендации по безопасности

1. **Для production** измените SELECT политику:
```sql
-- Только аутентифицированные пользователи могут читать
DROP POLICY "Users can view submissions with their email" 
ON public.quiz_submissions;

CREATE POLICY "Only authenticated users can view submissions"
ON public.quiz_submissions
FOR SELECT
TO authenticated
USING (true);
```

2. **Добавьте политику UPDATE для админов:**
```sql
CREATE POLICY "Only admins can update submissions"
ON public.quiz_submissions
FOR UPDATE
TO authenticated
USING (auth.jwt() ->> 'role' = 'admin')
WITH CHECK (auth.jwt() ->> 'role' = 'admin');
```

## 🔌 API Integration

### Вставка данных (Insert)

```typescript
import { supabase } from "@/integrations/supabase/client";

const submitQuiz = async (quizData: QuizData) => {
  const { data, error } = await supabase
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
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};
```

### Получение данных (Select)

```typescript
// Получить все заявки
const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .order("created_at", { ascending: false });

// Получить заявки по email
const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .eq("email", "client@example.com");

// Получить заявки за период
const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .gte("created_at", "2024-01-01")
  .lte("created_at", "2024-12-31");

// Получить заявки с фильтрацией
const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .eq("recommended_package", "Премиум")
  .gte("project_area", 100);
```

### Статистика (Aggregation)

```typescript
// Подсчет количества заявок
const { count, error } = await supabase
  .from("quiz_submissions")
  .select("*", { count: "exact", head: true });

// Заявки по стилям (требует RPC функцию)
// Создайте SQL функцию в Supabase:
CREATE OR REPLACE FUNCTION get_submissions_by_style()
RETURNS TABLE (style TEXT, count BIGINT) AS $$
  SELECT preferred_style as style, COUNT(*) as count
  FROM quiz_submissions
  GROUP BY preferred_style
  ORDER BY count DESC;
$$ LANGUAGE SQL;

// Использование в коде:
const { data, error } = await supabase
  .rpc("get_submissions_by_style");
```

## 🔧 Edge Functions

### send-quiz-email

**Файл:** `supabase/functions/send-quiz-email/index.ts`

Edge Function для отправки email уведомлений после заполнения квиза.

**Вызов функции:**

```typescript
const { data, error } = await supabase.functions.invoke("send-quiz-email", {
  body: {
    name: "Иван Иванов",
    email: "ivan@example.com",
    phone: "+7 999 123 45 67",
    recommendedPackage: "Премиум",
    estimatedBudgetMin: 500000,
    estimatedBudgetMax: 800000,
    preferredStyle: "Современный",
    objectType: "Квартира",
    projectArea: 100,
    designCharacter: "Стильный",
    priorities: ["Дизайн", "Качество материалов"],
    projectDescription: "Описание проекта...",
  },
});
```

**Настройка Edge Function:**

1. Установите Supabase CLI
2. Настройте переменные окружения для функции (email credentials)
3. Разверните функцию:
```bash
supabase functions deploy send-quiz-email
```

## 📊 Миграции

### Создание новой миграции

```bash
# Через Supabase CLI
supabase migration new migration_name

# Применение миграций
supabase db push

# Откат миграции
supabase db reset
```

### Существующие миграции

**20251101131030_b55ef266-4aa5-4eef-9aab-e1a52bef9c03.sql**
- Создание таблицы quiz_submissions
- Настройка RLS
- Создание индексов

## 🔍 Мониторинг и аналитика

### Полезные SQL запросы

```sql
-- Статистика по дням
SELECT 
  DATE(created_at) as date,
  COUNT(*) as submissions,
  AVG(estimated_budget_min) as avg_budget
FROM quiz_submissions
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Популярные стили
SELECT 
  preferred_style,
  COUNT(*) as count,
  ROUND(AVG(project_area)) as avg_area
FROM quiz_submissions
GROUP BY preferred_style
ORDER BY count DESC;

-- Конверсия по пакетам
SELECT 
  recommended_package,
  COUNT(*) as count,
  ROUND(AVG(estimated_budget_max)) as avg_max_budget
FROM quiz_submissions
GROUP BY recommended_package;

-- Последние заявки
SELECT 
  name,
  email,
  phone,
  recommended_package,
  created_at
FROM quiz_submissions
ORDER BY created_at DESC
LIMIT 10;
```

## 🧪 Тестирование БД

### Тестовые данные

```sql
-- Вставка тестовой заявки
INSERT INTO quiz_submissions (
  preferred_style,
  object_type,
  project_area,
  design_character,
  priorities,
  name,
  email,
  phone,
  project_description,
  estimated_budget_min,
  estimated_budget_max,
  recommended_package,
  consent_given
) VALUES (
  'Современный',
  'Квартира',
  85,
  'Стильный',
  '["Дизайн", "Функциональность"]'::jsonb,
  'Тест Тестов',
  'test@example.com',
  '+7 999 999 99 99',
  'Тестовое описание проекта',
  255000,
  425000,
  'Стандарт',
  true
);
```

## 📋 Backup и восстановление

### Автоматический backup

Supabase автоматически создает ежедневные backup'ы на платных планах.

### Ручной export

```bash
# Через Supabase CLI
supabase db dump -f backup.sql

# Через Dashboard
# Settings → Database → Download backup
```

### Восстановление

```bash
# Через CLI
supabase db reset
psql -h db.YOUR_PROJECT_REF.supabase.co -U postgres -f backup.sql
```

## 🔗 Полезные ссылки

- [Supabase SQL Editor](https://app.supabase.com/project/_/sql)
- [Supabase Table Editor](https://app.supabase.com/project/_/editor)
- [RLS Documentation](https://supabase.com/docs/guides/auth/row-level-security)
- [Edge Functions Guide](https://supabase.com/docs/guides/functions)


