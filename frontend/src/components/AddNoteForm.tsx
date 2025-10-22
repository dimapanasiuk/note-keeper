import { useState } from 'react';
import { Box, TextField, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

interface AddNoteFormProps {
  onAdd: (title: string) => void;
}

export const AddNoteForm = ({ onAdd }: AddNoteFormProps) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim());
      setTitle('');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 1, mb: 3 }}>
      <TextField
        fullWidth
        placeholder="Добавить новую заметку..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        variant="outlined"
      />
      <IconButton type="submit" color="primary" size="large">
        <AddIcon />
      </IconButton>
    </Box>
  );
};

