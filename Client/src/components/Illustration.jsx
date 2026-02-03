import React from 'react';
import styles from '../styles/Illustration.module.css';
import mainImg from '../assets/main.png';

const Illustration = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <img src={mainImg} alt="Pocket Notes" className={styles.image} />
        <h1 className={styles.title}>Pocket Notes</h1>
        <p className={styles.description}>
          Send and receive messages without keeping your phone online.<br />
          Use Pocket Notes on up to 4 linked devices and 1 mobile phone
        </p>
      </div>
      <div className={styles.footer}>
        <span className={styles.lockIcon}>🔒</span> end-to-end encrypted
      </div>
    </div>
  );
};

export default Illustration;
