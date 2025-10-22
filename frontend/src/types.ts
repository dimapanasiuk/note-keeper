export interface Note {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface CreateNoteDto {
  title: string;
}

export interface UpdateNoteDto {
  title?: string;
  completed?: boolean;
}

