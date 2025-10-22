import { Request, Response, NextFunction } from 'express';

/**
 * Класс для кастомных ошибок приложения
 */
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

/**
 * Обработчик ошибок
 */
export function errorHandler(
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.message,
      status: 'error'
    });
    return;
  }

  // Логирование неожиданных ошибок
  console.error('Unexpected error:', err);

  res.status(500).json({
    error: 'Внутренняя ошибка сервера',
    status: 'error'
  });
}

/**
 * Обработчик для несуществующих роутов
 */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: `Маршрут ${req.originalUrl} не найден`,
    status: 'error'
  });
}

