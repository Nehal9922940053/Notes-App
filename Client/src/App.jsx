import React, { useState, useEffect } from 'react';
import GroupList from './components/GroupList';
import CreateGroupModal from './components/CreateGroupModal';
import GroupHeader from './components/GroupHeader';
import NoteInput from './components/NoteInput';
import Illustration from './components/Illustration';
import NoteCard from './components/NoteCard';
import { loadFromStorage, saveToStorage } from './utils/storage';
import { genId } from './utils/idGenerator';
import './App.css';

const App = () => {
  const [groups, setGroups] = useState([]);
  const [notes, setNotes] = useState([]);
  const [currentGroupId, setCurrentGroupId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentNotes, setCurrentNotes] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const colors = ['#B38BFA', '#FF79F2', '#43E6FC', '#F19576', '#0047FF', '#6691FF'];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const savedGroups = loadFromStorage('groups') || [];
    const savedNotes = loadFromStorage('notes') || [];
    setGroups(savedGroups);
    setNotes(savedNotes);
  }, []);

  useEffect(() => {
    saveToStorage('groups', groups);
  }, [groups]);

  useEffect(() => {
    saveToStorage('notes', notes);
  }, [notes]);

  useEffect(() => {
    if (currentGroupId) {
      setCurrentNotes(notes.filter(note => note.groupId === currentGroupId));
    } else {
      setCurrentNotes([]);
    }
  }, [notes, currentGroupId]);



  const handleCreateGroup = (name, color) => {
  const trimmedName = name.trim();
  if (groups.some(g => g.name.toLowerCase() === trimmedName.toLowerCase())) {
    alert("Group name already exists.");
    return;
  }
  const newGroup = { id: genId(), name: trimmedName, color };
  const updatedGroups = [...groups, newGroup];
  setGroups(updatedGroups);
  setCurrentGroupId(newGroup.id);
  setShowModal(false);
};

  const handleAddNote = (text) => {
    if (!currentGroupId || !text.trim()) return;
    const newNote = {
      id: genId(),
      groupId: currentGroupId,
      text: text.trim(),
      createdAt: new Date().toISOString()
    };
    setNotes([...notes, newNote]);
  };

  const currentGroup = groups.find(g => g.id === currentGroupId);

  return (
    <div className="app">
      {(!isMobile || !currentGroupId) && (
        <GroupList
          groups={groups}
          currentGroupId={currentGroupId}
          onSelectGroup={setCurrentGroupId}
          onCreateGroup={() => setShowModal(true)}
        />
      )}
      
      {(!isMobile || currentGroupId) && (
        <div className="rightPanel">
          {currentGroup ? (
            <>
              <GroupHeader 
                group={currentGroup} 
                isMobile={isMobile} 
                onBack={() => setCurrentGroupId(null)} 
              />
              <div className="content">
                <div className="notesList">
                  {currentNotes.map(note => (
                    <NoteCard key={note.id} note={note} />
                  ))}
                </div>
              </div>
              <NoteInput onSave={handleAddNote} />
            </>
          ) : (
            !isMobile && (
              <div className="content">
                <Illustration />
              </div>
            )
          )}
        </div>
      )}

      {showModal && (
        <CreateGroupModal
          colors={colors}
          onClose={() => setShowModal(false)}
          onCreate={handleCreateGroup}
        />
      )}
    </div>
  );
};

export default App;
