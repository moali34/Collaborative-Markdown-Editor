import React from 'react';
import { ListGroup, Button } from 'react-bootstrap';

const NoteList = ({ notes, selectNote, deleteNote }) => {
  return (
    <ListGroup>
      {notes.map((note) => (
        <ListGroup.Item key={note.id} className="d-flex justify-content-between align-items-center">
          <span style={{ cursor: 'pointer' }} onClick={() => selectNote(note.id)}>
            {note.title || 'Untitled Note'}
          </span>
          <Button variant="danger" size="sm" onClick={() => deleteNote(note.id)}>Delete</Button>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default NoteList;
