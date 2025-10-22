import fs from 'fs/promises';
import type { Note } from '../types.js';
import { DATA_FILE } from '../constants.js';

/**
 * Инициализация файла с данными
 */
export async function initDataFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify([]));
  }
}

/**
 * Чтение заметок из файла
 */
export async function readNotes(): Promise<Note[]> {
  const data = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(data);
}

/**
 * Запись заметок в файл
 */
export async function writeNotes(notes: Note[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(notes, null, 2));
}

