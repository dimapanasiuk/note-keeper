# 📝 Note Keeper

Простое приложение для управления заметками с микросервисной архитектурой.

## Структура проекта

```
note-keeper/
├── frontend/           # React + TypeScript + Vite + MUI
├── notes-service/      # Express микросервис для заметок
└── README.md
```

## Технологии

### Frontend
- React 18
- TypeScript
- Vite
- Material-UI (MUI)

### Backend (Notes Service)
- Node.js
- Express
- TypeScript
- Хранение в JSON файле

## Установка и запуск

### 1. Notes Service (Backend)

```bash
cd notes-service
npm install
npm run dev
```

Сервис запустится на `http://localhost:3001`

**Доступные команды:**
- `npm run dev` - запуск в режиме разработки
- `npm run build` - сборка TypeScript
- `npm start` - запуск production версии

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`

**Доступные команды:**
- `npm run dev` - запуск dev сервера
- `npm run build` - сборка для production
- `npm run preview` - предпросмотр production сборки

## API Endpoints

### Notes Service (Port 3001)

- `GET /api/notes` - получить все заметки
- `POST /api/notes` - создать новую заметку
  ```json
  { "title": "Название заметки" }
  ```
- `PUT /api/notes/:id` - обновить заметку
  ```json
  { "title": "Новое название", "completed": true }
  ```
- `DELETE /api/notes/:id` - удалить заметку

## Особенности

- ✅ Создание, редактирование, удаление заметок
- ✅ Отметка заметок как выполненных
- ✅ Современный UI на Material-UI
- ✅ TypeScript для типобезопасности
- ✅ Микросервисная архитектура (готово к расширению)
- ✅ Простое хранилище в JSON файле

## Разработка

Проект использует микросервисную архитектуру и готов к добавлению новых сервисов.

Для добавления нового микросервиса просто создайте новую папку в корне проекта рядом с `notes-service`.

## Требования

- Node.js 18+ (рекомендуется 20+)
- npm или yarn

