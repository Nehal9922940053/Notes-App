import React, { useState, useRef, useEffect } from 'react';
import styles from '../styles/NoteInput.module.css';

const NoteInput = ({ onSave }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const adjustHeight = () => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = `${ta.scrollHeight}px`;
    }
  };

  const handleChange = (e) => {
    setText(e.target.value);
  };

  useEffect(() => {
    adjustHeight();
  }, [text]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && text.trim()) {
      e.preventDefault();
      onSave(text);
      setText('');
    }
  };

  const handleSubmit = () => {
    if (text.trim()) {
      onSave(text);
      setText('');
    }
  };

  const hasText = text.trim().length > 0;

  return (
    <div className={styles.container}>
      <div className={styles.inputWrapper}>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Enter your text here..........."
          className={styles.textarea}
        />
        <button
          onClick={handleSubmit}
          disabled={!hasText}
          className={`${styles.sendButton} ${hasText ? styles.active : styles.disabled}`}
        >
          {/* &gt;  */}
          <svg
            width="35"
            height="29"
            viewBox="0 0 35 29"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={hasText ? styles.activeSvg : styles.disabledSvg}
          >
            <path
              d="M34.2 14.5L0.599976 28.1V18.1L20.6 14.5L0.599976 10.9V0.900024L34.2 14.5Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default NoteInput;