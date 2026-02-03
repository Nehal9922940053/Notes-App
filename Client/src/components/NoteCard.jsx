import React from 'react';
import styles from '../styles/NoteCard.module.css';

const NoteCard = ({ note }) => {
  const date = new Date(note.createdAt);
  
  const formatDate = (date) => {
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'long' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const formatTime = (date) => {
    return date.toLocaleString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    });
  };

  return (
    <div className={styles.noteCard}>
      <p className={styles.noteText}>{note.text}</p>
      <div className={styles.dateTime}>
        <span>{formatDate(date)}</span>
        <span className={styles.dot}>•</span>
        <span>{formatTime(date)}</span>
      </div>
    </div>
  );
};

export default NoteCard;
