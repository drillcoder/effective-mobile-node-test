# Users Service (Effective Mobile test task)

Сервис для работы с пользователями:
- регистрация;
- авторизация;
- получение пользователя по ID (admin или владелец);
- список пользователей (только admin);
- блокировка пользователя (admin или пользователь сам себя).

## Стек
- Node.js + Express + TypeScript
- PostgreSQL
- Prisma ORM
- JWT auth
- Docker + Docker Compose

## Запуск
```bash
docker compose up --build
```

Сервис будет доступен по адресу:
- `http://localhost:3000`

Проверка здоровья:
```bash
curl http://localhost:3000/health
```

## Endpoint'ы

### 1) Регистрация
`POST /api/auth/register`

```json
{
  "fullName": "Иван Иванов",
  "birthDate": "2000-01-01",
  "email": "ivan@example.com",
  "password": "secret123",
  "role": "user"
}
```

### 2) Авторизация
`POST /api/auth/login`

```json
{
  "email": "ivan@example.com",
  "password": "secret123"
}
```

### 3) Получение пользователя по ID
`GET /api/users/:id`

Заголовок:
`Authorization: Bearer <token>`

### 4) Получение списка пользователей (только admin)
`GET /api/users`

Заголовок:
`Authorization: Bearer <admin_token>`

### 5) Блокировка пользователя
`PATCH /api/users/:id/block`

Заголовок:
`Authorization: Bearer <token>`
