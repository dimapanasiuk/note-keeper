import express from 'express';
import cors from 'cors';
import { PORT } from './constants.js';
import { initDataFile } from './utils/fileUtils.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import notesRouter from './routes/notes.routes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Роуты
app.use('/api/notes', notesRouter);

// Обработчик несуществующих маршрутов
app.use(notFoundHandler);

// Обработчик ошибок (должен быть последним)
app.use(errorHandler);

// Запуск сервера
await initDataFile();
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
