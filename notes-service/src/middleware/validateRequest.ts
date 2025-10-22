import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler.js';

/**
 * Middleware для валидации создания заметки
 */
export function validateCreateNote(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const { title } = req.body;

  if (!title) {
    throw new AppError(400, 'Название заметки обязательно');
  }

  if (typeof title !== 'string') {
    throw new AppError(400, 'Название должно быть строкой');
  }

  if (title.trim().length === 0) {
    throw new AppError(400, 'Название не может быть пустым');
  }

  if (title.length > 500) {
    throw new AppError(400, 'Название не может быть длиннее 500 символов');
  }

  next();
}

/**
 * Middleware для валидации обновления заметки
 */
export function validateUpdateNote(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const { title, completed } = req.body;

  if (title === undefined && completed === undefined) {
    throw new AppError(400, 'Необходимо указать хотя бы одно поле для обновления');
  }

  if (title !== undefined) {
    if (typeof title !== 'string') {
      throw new AppError(400, 'Название должно быть строкой');
    }

    if (title.trim().length === 0) {
      throw new AppError(400, 'Название не может быть пустым');
    }

    if (title.length > 500) {
      throw new AppError(400, 'Название не может быть длиннее 500 символов');
    }
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    throw new AppError(400, 'Поле completed должно быть boolean');
  }

  next();
}

