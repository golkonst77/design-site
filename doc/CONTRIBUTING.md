# Руководство по внесению вклада

## 👋 Добро пожаловать!

Спасибо за интерес к проекту! Это руководство поможет вам начать работу над проектом.

## 🚀 Начало работы

### 1. Форк и клонирование

```bash
# Форкните репозиторий на GitHub

# Клонируйте ваш форк
git clone https://github.com/YOUR_USERNAME/web-scaffolding-studio.git
cd web-scaffolding-studio

# Добавьте upstream репозиторий
git remote add upstream https://github.com/ORIGINAL_OWNER/web-scaffolding-studio.git
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка окружения

Создайте `.env.local`:
```bash
cp .env.example .env.local
# Заполните необходимые переменные
```

### 4. Запуск проекта

```bash
npm run dev
```

## 🌿 Git Workflow

### Создание ветки

```bash
# Обновите main ветку
git checkout main
git pull upstream main

# Создайте feature ветку
git checkout -b feature/your-feature-name

# Или bugfix ветку
git checkout -b fix/bug-description
```

### Naming Convention для веток

**Типы веток:**
- `feature/` - новая функциональность
- `fix/` - исправление багов
- `docs/` - изменения в документации
- `refactor/` - рефакторинг кода
- `test/` - добавление тестов
- `chore/` - обновление зависимостей и т.д.

**Примеры:**
```
feature/add-contact-form
fix/quiz-validation-error
docs/update-api-documentation
refactor/improve-hero-component
test/add-quiz-page-tests
chore/update-dependencies
```

## 💻 Стандарты кодирования

### TypeScript

```typescript
// ✅ Хорошо - явные типы
interface User {
  id: string;
  name: string;
  email: string;
}

const getUser = async (id: string): Promise<User> => {
  // ...
};

// ❌ Плохо - any типы
const getUser = async (id: any): Promise<any> => {
  // ...
};
```

### React Components

```typescript
// ✅ Хорошо - функциональный компонент с типами
interface ButtonProps {
  variant?: "primary" | "secondary";
  onClick: () => void;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = "primary", 
  onClick, 
  children 
}) => {
  return (
    <button 
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

// ❌ Плохо - без типов и props деструктуризации
export const Button = (props) => {
  return <button onClick={props.onClick}>{props.children}</button>;
};
```

### Именование

**Компоненты:** PascalCase
```typescript
// ✅
const UserProfile = () => { };
const QuizForm = () => { };

// ❌
const userProfile = () => { };
const quiz_form = () => { };
```

**Функции и переменные:** camelCase
```typescript
// ✅
const getUserData = () => { };
const isLoading = true;

// ❌
const GetUserData = () => { };
const is_loading = true;
```

**Константы:** UPPER_SNAKE_CASE
```typescript
// ✅
const MAX_RETRIES = 3;
const API_ENDPOINT = "/api/users";

// ❌
const maxRetries = 3;
const apiEndpoint = "/api/users";
```

**Файлы:**
- Компоненты: PascalCase.tsx (`UserProfile.tsx`)
- Утилиты: camelCase.ts (`formatDate.ts`)
- Типы: camelCase.ts (`userTypes.ts`)

### Структура файлов

```typescript
// 1. Импорты (сгруппированы)
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { formatDate } from "@/lib/utils";
import type { User } from "@/types";

// 2. Типы и интерфейсы
interface ComponentProps {
  user: User;
  onUpdate: () => void;
}

// 3. Константы
const MAX_ITEMS = 10;

// 4. Компонент
export const Component: React.FC<ComponentProps> = ({ user, onUpdate }) => {
  // 4.1 Hooks
  const [state, setState] = useState();
  const { data } = useQuery({ /* ... */ });
  
  // 4.2 Effects
  useEffect(() => {
    // ...
  }, []);
  
  // 4.3 Handlers
  const handleClick = () => {
    // ...
  };
  
  // 4.4 Render helpers
  const renderContent = () => {
    // ...
  };
  
  // 4.5 Return
  return (
    <div>
      {/* JSX */}
    </div>
  );
};

// 5. Export по умолчанию (если нужно)
export default Component;
```

## 🎨 CSS/Tailwind

### Предпочитайте Tailwind классы

```tsx
// ✅ Хорошо
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">

// ❌ Плохо (inline styles без причины)
<div style={{ display: "flex", padding: "16px" }}>
```

### Используйте семантические классы

```tsx
// ✅ Хорошо
<Button variant="primary" size="lg">

// ❌ Плохо
<Button className="bg-blue-500 text-white px-8 py-3 rounded">
```

### Адаптивность

```tsx
// ✅ Mobile-first подход
<div className="text-sm md:text-base lg:text-lg">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

## ✅ Checklist перед коммитом

- [ ] Код проходит линтер (`npm run lint`)
- [ ] Нет TypeScript ошибок
- [ ] Добавлены необходимые типы
- [ ] Компоненты адаптивны (mobile/tablet/desktop)
- [ ] Нет console.log (кроме важных логов)
- [ ] Удален закомментированный код
- [ ] Обновлена документация (если нужно)

## 📝 Commit Messages

### Формат

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Типы

- `feat` - новая функциональность
- `fix` - исправление бага
- `docs` - изменения в документации
- `style` - форматирование кода
- `refactor` - рефакторинг
- `test` - добавление тестов
- `chore` - обновление зависимостей, конфигурации

### Примеры

```bash
# Новая функция
git commit -m "feat(quiz): add email validation to contact form"

# Исправление бага
git commit -m "fix(navbar): resolve mobile menu toggle issue"

# Документация
git commit -m "docs(api): update API endpoint documentation"

# Рефакторинг
git commit -m "refactor(hero): improve component structure and readability"

# Обновление зависимостей
git commit -m "chore(deps): update react-query to v5.0.0"
```

### Описание коммита

```bash
git commit -m "feat(quiz): add progress indicator

- Add progress bar component
- Show completion percentage
- Add step counter
- Style with primary colors

Closes #123"
```

## 🔄 Pull Request Process

### 1. Проверьте свой код

```bash
# Обновите main
git checkout main
git pull upstream main

# Rebase вашу ветку
git checkout feature/your-feature
git rebase main

# Исправьте конфликты (если есть)
# git add .
# git rebase --continue

# Проверка
npm run lint
npm run build
```

### 2. Push в ваш форк

```bash
git push origin feature/your-feature
```

### 3. Создайте Pull Request

На GitHub создайте PR с описанием:

**Шаблон PR:**
```markdown
## Описание

Краткое описание изменений.

## Тип изменений

- [ ] Новая функциональность
- [ ] Исправление бага
- [ ] Рефакторинг
- [ ] Документация
- [ ] Другое (укажите)

## Что изменено

- Добавлено: ...
- Изменено: ...
- Удалено: ...

## Скриншоты

(если применимо)

## Checklist

- [ ] Код проходит линтер
- [ ] Нет TypeScript ошибок
- [ ] Проверено на мобильных устройствах
- [ ] Обновлена документация
- [ ] Добавлены/обновлены тесты

## Связанные issue

Closes #123
```

### 4. Code Review

- Реагируйте на комментарии ревьюеров
- Вносите необходимые изменения
- Push изменения в ту же ветку

```bash
# Внесите изменения
git add .
git commit -m "fix: address review comments"
git push origin feature/your-feature
```

## 🐛 Reporting Bugs

### Создайте Issue

**Шаблон Bug Report:**
```markdown
## Описание бага

Четкое описание проблемы.

## Шаги для воспроизведения

1. Перейти на '...'
2. Нажать на '...'
3. Скролл до '...'
4. Видим ошибку

## Ожидаемое поведение

Что должно было произойти.

## Фактическое поведение

Что произошло на самом деле.

## Скриншоты

(если применимо)

## Окружение

- OS: [e.g. Windows 10, macOS 13.0]
- Browser: [e.g. Chrome 120, Firefox 121]
- Node version: [e.g. 18.17.0]

## Дополнительный контекст

Любая дополнительная информация.
```

## 💡 Feature Requests

**Шаблон Feature Request:**
```markdown
## Описание функции

Четкое описание желаемой функциональности.

## Проблема

Какую проблему это решит?

## Предложенное решение

Как вы видите реализацию?

## Альтернативы

Рассматривали ли вы альтернативы?

## Дополнительный контекст

Скриншоты, примеры из других проектов и т.д.
```

## 📚 Документация

### Когда обновлять документацию

- ✅ Добавлена новая функциональность
- ✅ Изменен API
- ✅ Обновлены environment variables
- ✅ Изменена структура проекта
- ✅ Добавлены новые зависимости

### Какую документацию обновлять

- `README.md` - общий обзор
- `ARCHITECTURE.md` - изменения в архитектуре
- `COMPONENTS.md` - новые/измененные компоненты
- `API.md` - изменения в API
- `DEPLOYMENT.md` - изменения в деплое
- `FEATURES.md` - новые функции

## 🧪 Тестирование (Рекомендации)

### Unit тесты

```typescript
// Component.test.tsx
import { render, screen } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("renders with text", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    
    screen.getByText("Click").click();
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Integration тесты

```typescript
// QuizPage.test.tsx
describe("QuizPage", () => {
  it("submits quiz data", async () => {
    render(<QuizPage />);
    
    // Fill form
    fireEvent.change(screen.getByLabelText("Имя"), {
      target: { value: "Test User" }
    });
    
    // Submit
    fireEvent.click(screen.getByText("Отправить"));
    
    // Verify
    await waitFor(() => {
      expect(screen.getByText("Успешно!")).toBeInTheDocument();
    });
  });
});
```

## 🤝 Взаимодействие с сообществом

### Будьте вежливы и уважительны

- ✅ Конструктивная критика
- ✅ Помощь новичкам
- ✅ Терпение в обсуждениях
- ❌ Токсичность
- ❌ Оскорбления
- ❌ Спам

### Коммуникация

- Используйте GitHub Issues для багов и feature requests
- Используйте Pull Requests для обсуждения кода
- Будьте ясны и конкретны

## 📞 Нужна помощь?

- 📖 Прочитайте [документацию](./README.md)
- 🐛 Проверьте [существующие issues](https://github.com/owner/repo/issues)
- 💬 Задайте вопрос в новом issue

## 📄 Лицензия

Внося вклад в проект, вы соглашаетесь, что ваш вклад будет лицензирован под той же лицензией, что и проект.

---

Спасибо за вклад в проект! 🎉


