# Гортех
**Гортех** — удобный сайт для аренды спецтехники с возможностью выбора локации на карте, тарифа и времени работ с расчетом итоговой стоимости еще до оформления заявки.

---

### Стек технологий
* **Frontend**
  * Next.js
  * Typescript
  * SCSS
  * Leaflet
  * React hook form
  * Mobx
  * Swiper
* **Backend**
  * Hono
  * Typescript
  * Bcrypt
  * Mongoose
  * Nodemailer
  * Sharp
  * Zod

---

### Ключевые фичи
* JWT авторизация с **серверной защитой роутов** через proxy next.js
* **Роли** пользователей
* Выбор локации и отображение заявок на **интерактивной карте**
* **Оптимизация и сжатие изображений** через sharp

---

### Тестовые аккаунты
* **Администратор:**
  * Почта: `admin@gmail.com`
  * Пароль: `123123`
* **Менеджер:**
  * Почта: `manager@gmail.com`
  * Пароль: `123123`
* **Пользователь:**
  * Почта: `user@gmail.com`
  * Пароль: `123123`

---

### Инструкция по запуску (Docker)

Проект полностью контейнеризирован и предполагает запускаться через Docker, так что для локального запуска вам понадобятся Docker и Docker Compose

1. **Клонирование репозитория:**
  ```bash
   git clone https://github.com/Loksi-0/gor-tech.git
   ```

2. **Настройка переменных окружения:**
  * Frontend:
    Создайте файл .env в папке frontend со следующими переменными и заполните их своими данными:
    ```ini
    API_URL=/api
    ACCESS_SECRET=YOUR_ACCESS_SECRET # должен совпадать с секретом бекенда
    IGNORE_BUILD_TYPE_ERRORS=true
    UNOPTIMIZE_IMAGES=false
    ```
  * Backend:
    Создайте файл .env в папке backend со следующими переменными и заполните их своими данными:
    ```ini
    PORT=5000
    ACCESS_SECRET=YOUR_ACCESS_SECRET
    REFRESH_SECRET=YOUR_REFRESH_SECRET
    BCRYPT_SALT_ROUNDS=12
    NODE_ENV=production # dev для разработки и теста
    ```
    Создайте файлы .env.dev (для разработки) и .env.production (для продакшена) в папке backend. Заполните каждый из них следующими переменными:
    ```ini
    DB_URL=YOUR_DB_URL
    SMTP_HOST=YOUR_SMTP_HOST
    SMTP_PORT=YOUR_SMTP_PORT
    SMTP_USER=YOUR_SMTP_USER
    SMTP_PASSWORD=YOUR_SMTP_PASSWORD
    API_URL=https://gortex.ru # URL бекенда (для локального теста http://localhost:5003)
    CLIENT_URL=https://gortex.ru # URL фронтенда (для локального теста http://localhost:3003)
    ```

3. **Сборка и запуск контейнеров:**
  Запустите сборку контейнеров в фоновом режиме:
  ```bash
    docker compose up --build -d
  ```
  Команда автоматически скачает нужные образы, соберет фронтенд и бекенд, запустит контейнеры и настроит сеть между ними

4. **Доступ к приложению:**
  * **Frontend**: http://localhost:3003 (или http://<ip_вашего_сервера>:3003)
  * **Backend API**: http://backend:5000