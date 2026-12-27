# Гортех

**Гортех** — удобный сайт для аренды спецтехники с возможностью выбора локации на карте, тарифа и времени работ с расчетом итоговой стоимости еще до оформления заявки.

---

### Стек технологий

* **Frontend**
  * Next.js
  * Typescript
  * Tanstack Query
  * Thumbmark JS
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
* Связь **fingerprint** с каждым токеном для гибкого управления устройствами на одном аккаунте
* Выбор локации и отображение заявок на **интерактивной карте**
* **Оптимизация и сжатие изображений** через sharp

---

### Ссылка на проект

**[https://gortech.vodkand.ru](https://gortech.vodkand.ru)**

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

1. **Создание папки проекта:**

  Создайте папку gortechApp в любом месте вашего компьютера и перейдите в нее
  ```bash
  mkdir gortechApp
  cd gortechApp
  ```

2. **Клонирование репозитория:**

  Обратите внимание на точку в конце команды. С ней проект скопируется в текущую папку, а не создаст новую

  ```bash
   git clone https://github.com/Loksi-0/gor-tech.git .
   ```

3. **Настройка переменных окружения:**
  * Frontend:
    Создайте файл .env в папке frontend со следующими переменными и заполните их своими данными:
    ```ini
    SERVER_API_DOMAIN=http://gortech-backend:5000 # домен бекенда в контейнере для серверных запросов (для локального запуска и продакшена одинаковый)
    NEXT_PUBLIC_API_DOMAIN=https://gortech.vodkand.ru # домен бекенда для клиентских запросов (для локального теста http://localhost:5003)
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
    API_URL=https://gortech.vodkand.ru # URL бекенда (для локального теста http://localhost:5003)
    CLIENT_URL=https://gortech.vodkand.ru # URL фронтенда (для локального теста http://localhost:3003)
    SECURE_COOKIE=false # параметр secure для cookie. Для продакшена на https - true, для http - false
    ```

4. **Сборка и запуск контейнеров:**

  Запустите сборку контейнеров в фоновом режиме:
  ```bash
    docker compose up --build -d
  ```
  Команда автоматически скачает нужные образы, соберет фронтенд и бекенд, запустит контейнеры и настроит сеть между ними

5. **Доступ к приложению:**

  * **Frontend**: [http://localhost:3003](http://localhost:3003) (или http://<ip_вашего_сервера>:3003)
  * **Backend API**: [http://localhost:5003](http://localhost:5003) (или http://<ip_вашего_сервера>:5003. В Docker контейнере - http://gortech-backend:5000)