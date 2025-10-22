import type { Note, CreateNoteDto, UpdateNoteDto } from '../types';

const API_URL = 'http://localhost:3001/api';

export const notesApi = {
  async getAll(): Promise<Note[]> {
    const response = await fetch(`${API_URL}/notes`);
    if (!response.ok) throw new Error('Ошибка загрузки заметок');
    return response.json();
  },

  async create(data: CreateNoteDto): Promise<Note> {
    const response = await fetch(`${API_URL}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Ошибка создания заметки');
    return response.json();
  },

  async update(id: string, data: UpdateNoteDto): Promise<Note> {
    const response = await fetch(`${API_URL}/notes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Ошибка обновления заметки');
    return response.json();
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/notes/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Ошибка удаления заметки');
  },
};

