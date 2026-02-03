import React from 'react';
import styles from '../styles/GroupList.module.css';

const GroupList = ({ groups, currentGroupId, onSelectGroup, onCreateGroup }) => {

const getInitials = (name) => {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) {
    return words[0][0].toUpperCase();
  } else {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
};



  return (
    <div className={styles.sidebar}>
      <h1 className={styles.title}>Pocket Notes</h1>
      <div className={styles.groupsContainer}>
        {groups.map((group) => (
          <div
            key={group.id}
            className={`${styles.groupItem} ${
              currentGroupId === group.id ? styles.active : ''
            }`}
            onClick={() => onSelectGroup(group.id)}
          >
            <div
              className={styles.avatar}
              style={{ backgroundColor: group.color }}
            >
              {getInitials(group.name)}
            </div>
            <span className={styles.groupName}>{group.name}</span>
          </div>
        ))}
      </div>
      <button className={styles.addButton} onClick={onCreateGroup}>
        +
      </button>
    </div>
  );
};

export default GroupList;
