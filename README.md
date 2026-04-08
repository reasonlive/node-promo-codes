# Promo Codes API

REST API для управления промокодами и их активациями. Реализовано на **Node.js + TypeScript + TypeORM + PostgreSQL**.

## 📦 Функциональность

- **CRUD промокодов**: создание, получение (один/все), обновление, удаление.
- **Активация промокода** по email с проверками:
    - Один email может активировать конкретный промокод только один раз.
    - Промокод нельзя активировать сверх лимита использований.
    - Промокод активен только до указанной даты.

## 🛠 Стек технологий

- Node.js (v24+)
- Express 5
- TypeScript
- TypeORM
- PostgreSQL
- express-validator
- Helmet, CORS

## 🚀 Запуск проекта (локально)

### 1. Клонируйте репозиторий

```bash
git clone https://github.com/reasonlive/node-promo-codes.git
cd node-promo-codes
```

### 2. Установите зависимости

```bash
npm install
```

### 3. Настройте переменные окружения

```bash
cp .env.example .env
```

### 4. Создайте базу данных PostgreSQL

```sql
CREATE DATABASE promotion;
```

### 5. Запустите миграции

```bash
npm run migration:run
```

### 6. Запустите приложение

```bash
npm run dev
```

## 📡 API Endpoints

### Промокоды (Promo Codes)

| Метод | URL | Описание |
|-------|-----|-----------|
| GET | `/api/promo-codes` | Получить список всех промокодов |
| GET | `/api/promo-codes/:id` | Получить один промокод по UUID |
| POST | `/api/promo-codes` | Создать новый промокод |
| PUT | `/api/promo-codes/:id` | Обновить промокод |
| DELETE | `/api/promo-codes/:id` | Удалить промокод |

**Пример тела запроса (POST/PUT):**

```json
{
  "code": "SPRING26",
  "discount": 26,
  "usageLimit": 2,
  "expiresAt": "2025-12-31T23:59:59.000Z"
}
```

### Активации (Activations)

| Метод | URL                                  | Описание |
|-------|--------------------------------------|-----------|
| POST  | `/api/activations/SPRING26/activate` | Активировать промокод по email |

**Пример тела запроса (POST/PUT):**

```json
{
  "email": "user@example.com"
}
```

#### Успешный ответ (201 Created):

```json
{
  "message": "Promo code activated successfully",
  "activation": {
    "id": "uuid",
    "email": "user@example.com",
    "promoCodeId": "uuid",
    "activatedAt": "2025-01-01T12:00:00.000Z"
  }
}
```