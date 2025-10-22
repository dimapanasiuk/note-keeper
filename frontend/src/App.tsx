import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  List,
  Box,
  CircularProgress,
  Alert,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from '@mui/material';
import { NoteItem } from './components/NoteItem';
import { AddNoteForm } from './components/AddNoteForm';
import { notesApi } from './api/notes';
import type { Note } from './types';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
  },
});

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await notesApi.getAll();
      setNotes(data);
    } catch (err) {
      setError('Не удалось загрузить заметки. Проверьте, что сервер запущен.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async (title: string) => {
    try {
      const newNote = await notesApi.create({ title });
      setNotes([...notes, newNote]);
    } catch (err) {
      setError('Ошибка при создании заметки');
      console.error(err);
    }
  };

  const handleToggleNote = async (id: string, completed: boolean) => {
    try {
      const updatedNote = await notesApi.update(id, { completed });
      setNotes(notes.map((note) => (note.id === id ? updatedNote : note)));
    } catch (err) {
      setError('Ошибка при обновлении заметки');
      console.error(err);
    }
  };

  const handleUpdateNote = async (id: string, title: string) => {
    try {
      const updatedNote = await notesApi.update(id, { title });
      setNotes(notes.map((note) => (note.id === id ? updatedNote : note)));
    } catch (err) {
      setError('Ошибка при редактировании заметки');
      console.error(err);
    }
  };

  const handleDeleteNote = async (id: string) => {
    try {
      await notesApi.delete(id);
      setNotes(notes.filter((note) => note.id !== id));
    } catch (err) {
      setError('Ошибка при удалении заметки');
      console.error(err);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
          📝 Note Keeper
        </Typography>

        <Paper elevation={3} sx={{ p: 3 }}>
          <AddNoteForm onAdd={handleAddNote} />

          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          {loading ? (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress />
            </Box>
          ) : notes.length === 0 ? (
            <Typography variant="body1" color="text.secondary" align="center" py={4}>
              Заметок пока нет. Добавьте первую!
            </Typography>
          ) : (
            <List>
              {notes.map((note) => (
                <NoteItem
                  key={note.id}
                  note={note}
                  onToggle={handleToggleNote}
                  onUpdate={handleUpdateNote}
                  onDelete={handleDeleteNote}
                />
              ))}
            </List>
          )}
        </Paper>
      </Container>
    </ThemeProvider>
  );
}

export default App;
