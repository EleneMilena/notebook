import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState(null);
  const [noteText, setNoteText] = useState('');
  const [searchText, setSearchText] = useState('');
  const [isNewNote, setIsNewNote] = useState(false);

  const createNewNote = () => {
    setCurrentNote(Date.now());
    setNoteText('');
    setIsNewNote(true);
  };

  const saveNewNote = () => {
    if (noteText.trim() === '') {
      alert('Заметка не может быть пустой');
      return;
    }

    const newNote = {
      id: currentNote,
      content: noteText.trim(),
      date: new Date().toLocaleDateString('ru-RU')
    };

    setNotes([newNote, ...notes]);
    

    setCurrentNote(Date.now() + 1);
    setNoteText('');
    setIsNewNote(true);
  };


  const saveExistingNote = () => {
    if (noteText.trim() === '') {
      alert('Заметка не может быть пустой');
      return;
    }

    setNotes(notes.map(note =>
      note.id === currentNote
        ? { 
            ...note, 
            content: noteText.trim(),
            date: new Date().toLocaleDateString('ru-RU')
          }
        : note
    ));
  };


  const selectNote = (noteId) => {
    const note = notes.find(note => note.id === noteId);
    if (note) {
      setCurrentNote(noteId);
      setNoteText(note.content);
      setIsNewNote(false);
    }
  };


  const deleteCurrentNote = () => {
    if (!currentNote) return;

    setNotes(notes.filter(note => note.id !== currentNote));
    
    const remainingNotes = notes.filter(note => note.id !== currentNote);
    if (remainingNotes.length > 0) {
      setCurrentNote(remainingNotes[0].id);
      setNoteText(remainingNotes[0].content);
    } else {
      setCurrentNote(null);
      setNoteText('');
    }
    setIsNewNote(false);
  };


  const deleteNoteFromList = (noteId, e) => {
    e.stopPropagation();
    
    setNotes(notes.filter(note => note.id !== noteId));
    
    if (currentNote === noteId) {
      const remainingNotes = notes.filter(note => note.id !== noteId);
      if (remainingNotes.length > 0) {
        setCurrentNote(remainingNotes[0].id);
        setNoteText(remainingNotes[0].content);
      } else {
        setCurrentNote(null);
        setNoteText('');
      }
    }
  };


  const cancelNewNote = () => {
    if (notes.length > 0) {
      setCurrentNote(notes[0].id);
      setNoteText(notes[0].content);
    } else {
      setCurrentNote(null);
      setNoteText('');
    }
    setIsNewNote(false);
  };

  const filteredNotes = notes.filter(note =>
    note.content.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="App">
      <div className="notebook">   
        <div className="sidebar">
          <div className="sidebar-top">
            <button onClick={createNewNote} className="new-btn">
              + Новая заметка
            </button>
            <input
              type="text"
              placeholder="оиск..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="search"
            />
          </div>

          <div className="notes">
            {filteredNotes.length === 0 ? (
              <div className="empty-message">
                {searchText ? 'Заметки не найдены' : 'Заметок пока нет'}
              </div>
            ) : (
              filteredNotes.map(note => (
                <div
                  key={note.id}
                  className={`note-item ${currentNote === note.id && !isNewNote ? 'active' : ''}`}
                  onClick={() => selectNote(note.id)}
                >
                  <div className="note-content">
                    {note.content.substring(0, 30)}
                    {note.content.length > 30 ? '...' : ''}
                  </div>
                  <div className="note-footer">
                    <span className="date">{note.date}</span>
                    <button
                      onClick={(e) => deleteNoteFromList(note.id, e)}
                      className="delete"
                    >
                      х
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="editor">
          {currentNote ? (
            <div className="editor-content">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Начните писать вашу заметку..."
                className="text-area"
                autoFocus={isNewNote}
              />
              <div className="editor-buttons">
                {isNewNote ? (
                  <>
                    <button 
                      onClick={saveNewNote} 
                      className="btn save"
                      disabled={!noteText.trim()}
                    >
                      Сохранить
                    </button>
                    <button onClick={cancelNewNote} className="btn cancel">
                      Отмена
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={saveExistingNote} 
                      className="btn save"
                      disabled={!noteText.trim()}
                    >
                      Сохранить
                    </button>
                    <button 
                      onClick={deleteCurrentNote} 
                      className="btn delete-btn"
                    >
                      Удалить
                    </button>
                    <button onClick={createNewNote} className="btn new">
                      Новая
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="welcome-message">
              <button onClick={createNewNote} className="welcome-btn">
                Создать первую заметку
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;