import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import Editor from '../components/Editor';
import Preview from '../components/Preview';
import NoteList from '../components/NoteList';
import { v4 as uuidv4 } from 'uuid';

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [content, setContent] = useState('');

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem('notes')) || [];
    setNotes(savedNotes);
    if (savedNotes.length) setActiveNoteId(savedNotes[0].id);
  }, []);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    const activeNote = notes.find(n => n.id === activeNoteId);
    setContent(activeNote ? activeNote.content : '');
  }, [activeNoteId, notes]);

  const addNote = () => {
    const newNote = { id: uuidv4(), title: 'Untitled Note', content: '' };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const selectNote = (id) => setActiveNoteId(id);

  const deleteNote = (id) => setNotes(notes.filter(n => n.id !== id));

  const updateContent = (newContent) => {
    setContent(newContent);
    setNotes(notes.map(n => n.id === activeNoteId ? { ...n, content: newContent } : n));
  };

  return (
    <Container fluid style={{ height: '100vh', paddingTop: '20px' }}>
      <Row>
        <Col md={3} className="border-end">
          <Button variant="primary" className="mb-3 w-100" onClick={addNote}>+ New Note</Button>
          <NoteList notes={notes} selectNote={selectNote} deleteNote={deleteNote} />
        </Col>
        <Col md={4}>
          <Editor content={content} setContent={updateContent} />
        </Col>
        <Col md={5}>
          <Preview content={content} />
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
