# API Документация

## 🔌 Обзор API

Проект использует Supabase API для взаимодействия с backend. Все запросы выполняются через `@supabase/supabase-js` клиент.

## 🔑 Аутентификация

### Инициализация клиента

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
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

### Environment Variables

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_anon_key
```

## 📊 Database API

### Quiz Submissions

#### Создание заявки (INSERT)

**Endpoint:** `quiz_submissions` table

**Method:** INSERT

**Request:**
```typescript
interface QuizSubmissionRequest {
  preferred_style: string;
  object_type: string;
  project_area: number;
  design_character: string;
  priorities: string[];
  name: string;
  email: string;
  phone: string;
  project_description?: string;
  estimated_budget_min: number;
  estimated_budget_max: number;
  recommended_package: string;
  consent_given: boolean;
}

const { data, error } = await supabase
  .from("quiz_submissions")
  .insert({
    preferred_style: "Современный",
    object_type: "Квартира",
    project_area: 85,
    design_character: "Стильный",
    priorities: ["Дизайн", "Функциональность"],
    name: "Иван Иванов",
    email: "ivan@example.com",
    phone: "+7 999 123 45 67",
    project_description: "Трехкомнатная квартира в новостройке",
    estimated_budget_min: 255000,
    estimated_budget_max: 425000,
    recommended_package: "Стандарт",
    consent_given: true,
  })
  .select()
  .single();
```

**Response (Success):**
```typescript
{
  data: {
    id: "uuid-here",
    preferred_style: "Современный",
    object_type: "Квартира",
    project_area: 85,
    design_character: "Стильный",
    priorities: ["Дизайн", "Функциональность"],
    name: "Иван Иванов",
    email: "ivan@example.com",
    phone: "+7 999 123 45 67",
    project_description: "Трехкомнатная квартира в новостройке",
    estimated_budget_min: 255000,
    estimated_budget_max: 425000,
    recommended_package: "Стандарт",
    consent_given: true,
    created_at: "2024-11-03T10:30:00.000Z"
  },
  error: null
}
```

**Response (Error):**
```typescript
{
  data: null,
  error: {
    message: "duplicate key value violates unique constraint",
    details: "...",
    hint: "...",
    code: "23505"
  }
}
```

**Error Codes:**
- `23505` - Duplicate key (unique constraint violation)
- `23502` - Not null violation (required field missing)
- `23514` - Check constraint violation
- `42P01` - Table doesn't exist
- `PGRST116` - RLS policy violation

#### Получение заявок (SELECT)

**Получить все заявки:**
```typescript
const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .order("created_at", { ascending: false });
```

**Получить заявку по ID:**
```typescript
const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .eq("id", "uuid-here")
  .single();
```

**Получить заявки по email:**
```typescript
const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .eq("email", "client@example.com")
  .order("created_at", { ascending: false });
```

**Фильтрация по параметрам:**
```typescript
const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .eq("recommended_package", "Премиум")
  .gte("project_area", 100)
  .lte("project_area", 200)
  .in("preferred_style", ["Современный", "Минимализм"])
  .order("created_at", { ascending: false })
  .limit(10);
```

**Пагинация:**
```typescript
const PAGE_SIZE = 10;
const page = 1;

const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .order("created_at", { ascending: false })
  .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
```

**Подсчет записей:**
```typescript
const { count, error } = await supabase
  .from("quiz_submissions")
  .select("*", { count: "exact", head: true });
```

**Поиск (полнотекстовый):**
```typescript
const { data, error } = await supabase
  .from("quiz_submissions")
  .select("*")
  .textSearch("project_description", "квартира студия");
```

#### Обновление заявки (UPDATE)

```typescript
const { data, error } = await supabase
  .from("quiz_submissions")
  .update({
    project_description: "Обновленное описание",
  })
  .eq("id", "uuid-here")
  .select()
  .single();
```

#### Удаление заявки (DELETE)

```typescript
const { error } = await supabase
  .from("quiz_submissions")
  .delete()
  .eq("id", "uuid-here");
```

## 📨 Edge Functions API

### send-quiz-email

**Описание:** Отправка email уведомления о новой заявке из квиза.

**Endpoint:** `send-quiz-email`

**Method:** POST

**Request:**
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
    designCharacter: "Премиум",
    priorities: ["Дизайн", "Качество материалов"],
    projectDescription: "Трехкомнатная квартира с видом на море",
  }
});
```

**Response (Success):**
```typescript
{
  data: {
    success: true,
    message: "Email sent successfully"
  },
  error: null
}
```

**Response (Error):**
```typescript
{
  data: null,
  error: {
    message: "Failed to send email",
    context: {
      ...errorDetails
    }
  }
}
```

## 🔄 React Query Integration

### Hooks для работы с API

#### useQuizSubmissions (получение заявок)

```typescript
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const useQuizSubmissions = () => {
  return useQuery({
    queryKey: ["quiz-submissions"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quiz_submissions")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      return data;
    },
    refetchInterval: 30000, // обновление каждые 30 секунд
  });
};

// Использование
const { data, isLoading, error } = useQuizSubmissions();
```

#### useSubmitQuiz (создание заявки)

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const useSubmitQuiz = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (quizData: QuizData) => {
      const { data, error } = await supabase
        .from("quiz_submissions")
        .insert(quizData)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      // Invalidate и refetch
      queryClient.invalidateQueries({ queryKey: ["quiz-submissions"] });
    },
  });
};

// Использование
const mutation = useSubmitQuiz();

const handleSubmit = () => {
  mutation.mutate(quizData, {
    onSuccess: () => {
      toast.success("Заявка отправлена!");
    },
    onError: (error) => {
      toast.error("Ошибка: " + error.message);
    },
  });
};
```

#### useQuizStats (статистика)

```typescript
export const useQuizStats = () => {
  return useQuery({
    queryKey: ["quiz-stats"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("quiz_submissions")
        .select("*", { count: "exact", head: true });
      
      if (error) throw error;
      
      // Дополнительная статистика через RPC
      const { data: styleStats } = await supabase
        .rpc("get_submissions_by_style");
      
      return {
        totalSubmissions: count,
        styleStats,
      };
    },
  });
};
```

## 🔔 Realtime Subscriptions

### Подписка на новые заявки

```typescript
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export const useRealtimeSubmissions = () => {
  useEffect(() => {
    const subscription = supabase
      .channel("quiz_submissions")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "quiz_submissions",
        },
        (payload) => {
          console.log("Новая заявка:", payload.new);
          toast.info("Получена новая заявка!");
          
          // Обновить UI
          queryClient.invalidateQueries({ queryKey: ["quiz-submissions"] });
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);
};
```

## 🛡️ Обработка ошибок

### Error Handler Utility

```typescript
interface SupabaseError {
  message: string;
  details?: string;
  hint?: string;
  code?: string;
}

export const handleSupabaseError = (error: SupabaseError): string => {
  // Database errors
  if (error.code === "23505") {
    return "Запись с такими данными уже существует";
  }
  if (error.code === "23502") {
    return "Заполните все обязательные поля";
  }
  if (error.code === "PGRST116") {
    return "Недостаточно прав для выполнения операции";
  }
  
  // Network errors
  if (error.message.includes("Failed to fetch")) {
    return "Ошибка сети. Проверьте подключение к интернету";
  }
  
  // Default
  return error.message || "Произошла неизвестная ошибка";
};

// Использование
try {
  await supabase.from("quiz_submissions").insert(data);
} catch (error) {
  const message = handleSupabaseError(error as SupabaseError);
  toast.error(message);
}
```

## 🧪 Тестирование API

### Mock данные для тестов

```typescript
export const mockQuizSubmission = {
  preferred_style: "Современный",
  object_type: "Квартира",
  project_area: 85,
  design_character: "Стильный",
  priorities: ["Дизайн", "Функциональность"],
  name: "Test User",
  email: "test@example.com",
  phone: "+7 999 999 99 99",
  project_description: "Test description",
  estimated_budget_min: 255000,
  estimated_budget_max: 425000,
  recommended_package: "Стандарт",
  consent_given: true,
};
```

### Mock Supabase Client

```typescript
// __mocks__/supabase.ts
export const mockSupabase = {
  from: jest.fn(() => ({
    select: jest.fn().mockReturnThis(),
    insert: jest.fn().mockReturnThis(),
    update: jest.fn().mockReturnThis(),
    delete: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    single: jest.fn().mockResolvedValue({ 
      data: mockQuizSubmission, 
      error: null 
    }),
  })),
  functions: {
    invoke: jest.fn().mockResolvedValue({ 
      data: { success: true }, 
      error: null 
    }),
  },
};
```

## 📊 Rate Limiting

Supabase имеет следующие ограничения:

**Free tier:**
- 50,000 Monthly Active Users
- 500 MB Database space
- 1 GB File storage
- 2 GB Bandwidth

**API Limits:**
- 200 requests per second (по умолчанию)
- 100 concurrent connections

### Обработка rate limiting

```typescript
const submitWithRetry = async (data: QuizData, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const result = await supabase
        .from("quiz_submissions")
        .insert(data);
      
      return result;
    } catch (error: any) {
      if (error.code === "429" && i < retries - 1) {
        // Rate limit, wait and retry
        await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
        continue;
      }
      throw error;
    }
  }
};
```

## 🔗 Полезные ссылки

- [Supabase JS Client Documentation](https://supabase.com/docs/reference/javascript)
- [Supabase REST API](https://supabase.com/docs/guides/api)
- [PostgREST Documentation](https://postgrest.org/)
- [React Query Documentation](https://tanstack.com/query/latest)


