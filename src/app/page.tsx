'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import styles from '../styles/home.module.css';

export default function Home() {
  useEffect(() => {
    // Add animation to each span letter
    const spans = document.querySelectorAll(`.${styles.greetings} span`);
    spans.forEach((span, index) => {
      (span as HTMLElement).style.animationDelay = `${index * 0.2}s`;
    });
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.greetings}>
        <span>H</span>
        <span>A</span>
        <span>L</span>
        <span>L</span>
        <span>O</span>
        <span>ㅤ</span>
        <span>S</span>
        <span>A</span>
        <span>F</span>
        <span>♡︎</span>
      </div>
      <div className={styles.description}>
        <span>Ael punya sesuatu buat safina nih....</span>
      </div>
      <div className={styles.button}>
        <Link href="/flower">
          pencet ini cantik
        </Link>
      </div>
    </div>
  );
}
