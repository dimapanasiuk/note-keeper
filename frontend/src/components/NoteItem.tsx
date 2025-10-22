import { useState } from 'react';
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Checkbox,
  IconButton,
  TextField,
  Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import type { Note } from '../types';

interface NoteItemProps {
  note: Note;
  onToggle: (id: string, completed: boolean) => void;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

export const NoteItem = ({ note, onToggle, onUpdate, onDelete }: NoteItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(note.title);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(note.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(note.title);
    setIsEditing(false);
  };

  return (
    <ListItem
      secondaryAction={
        <Box>
          {isEditing ? (
            <>
              <IconButton edge="end" onClick={handleSave} color="primary">
                <SaveIcon />
              </IconButton>
              <IconButton edge="end" onClick={handleCancel}>
                <CancelIcon />
              </IconButton>
            </>
          ) : (
            <>
              <IconButton edge="end" onClick={() => setIsEditing(true)}>
                <EditIcon />
              </IconButton>
              <IconButton edge="end" onClick={() => onDelete(note.id)} color="error">
                <DeleteIcon />
              </IconButton>
            </>
          )}
        </Box>
      }
      disablePadding
    >
      <ListItemButton onClick={() => !isEditing && onToggle(note.id, !note.completed)} dense>
        <ListItemIcon>
          <Checkbox
            edge="start"
            checked={note.completed}
            tabIndex={-1}
            disableRipple
          />
        </ListItemIcon>
        {isEditing ? (
          <TextField
            fullWidth
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSave()}
            autoFocus
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <ListItemText
            primary={note.title}
            sx={{
              textDecoration: note.completed ? 'line-through' : 'none',
              opacity: note.completed ? 0.6 : 1,
            }}
          />
        )}
      </ListItemButton>
    </ListItem>
  );
};

