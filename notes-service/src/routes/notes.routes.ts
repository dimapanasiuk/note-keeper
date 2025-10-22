import { Router, Request, Response, NextFunction } from 'express';
import type { Note, CreateNoteDto, UpdateNoteDto } from '../types.js';
import { readNotes, writeNotes } from '../utils/fileUtils.js';
import { AppError } from '../middleware/errorHandler.js';
import { validateCreateNote, validateUpdateNote } from '../middleware/validateRequest.js';

const router = Router();

/**
 * GET /api/notes - получить все заметки
 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const notes = await readNotes();
    res.json(notes);
  } catch (error) {
    next(new AppError(500, 'Ошибка чтения заметок'));
  }
});

/**
 * POST /api/notes - создать новую заметку
 */
router.post(
  '/',
  validateCreateNote,
  async (req: Request<{}, {}, CreateNoteDto>, res: Response, next: NextFunction) => {
    try {
      const { title } = req.body;

      const notes = await readNotes();
      const newNote: Note = {
        id: Date.now().toString(),
        title,
        completed: false,
        createdAt: new Date().toISOString()
      };

      notes.push(newNote);
      await writeNotes(notes);

      res.status(201).json(newNote);
    } catch (error) {
      next(new AppError(500, 'Ошибка создания заметки'));
    }
  }
);

/**
 * PUT /api/notes/:id - обновить заметку
 */
router.put(
  '/:id',
  validateUpdateNote,
  async (req: Request<{ id: string }, {}, UpdateNoteDto>, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { title, completed } = req.body;

      const notes = await readNotes();
      const noteIndex = notes.findIndex(note => note.id === id);

      if (noteIndex === -1) {
        throw new AppError(404, 'Заметка не найдена');
      }

      if (title !== undefined) notes[noteIndex].title = title;
      if (completed !== undefined) notes[noteIndex].completed = completed;

      await writeNotes(notes);
      res.json(notes[noteIndex]);
    } catch (error) {
      if (error instanceof AppError) {
        next(error);
      } else {
        next(new AppError(500, 'Ошибка обновления заметки'));
      }
    }
  }
);

/**
 * DELETE /api/notes/:id - удалить заметку
 */
router.delete('/:id', async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const notes = await readNotes();
    const filteredNotes = notes.filter(note => note.id !== id);

    if (notes.length === filteredNotes.length) {
      throw new AppError(404, 'Заметка не найдена');
    }

    await writeNotes(filteredNotes);
    res.json({ message: 'Заметка удалена' });
  } catch (error) {
    if (error instanceof AppError) {
      next(error);
    } else {
      next(new AppError(500, 'Ошибка удаления заметки'));
    }
  }
});

export default router;

