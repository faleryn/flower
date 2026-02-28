'use client';

import { useEffect } from 'react';
import styles from '../../styles/flower.module.css';

export default function FlowerPage() {
  useEffect(() => {
    // Remove container class to start animations
    const timeout = setTimeout(() => {
      document.body.classList.remove(styles.container);
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.night}></div>
      <div className={styles.flowers}>
        {/* Flower 1 */}
        <div className={`${styles.flower} ${styles['flower--1']}`}>
          <div className={`${styles.flower__leafs} ${styles['flower__leafs--1']}`}>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--1']}`}></div>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--2']}`}></div>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--3']}`}></div>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--4']}`}></div>
            <div className={styles['flower__white-circle']}></div>

            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className={`${styles.flower__light} ${styles[`flower__light--${i}`]}`}></div>
            ))}
          </div>
          <div className={styles.flower__line}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={`${styles.flower__line__leaf} ${styles[`flower__line__leaf--${i}`]}`}></div>
            ))}
          </div>
        </div>

        {/* Flower 2 */}
        <div className={`${styles.flower} ${styles['flower--2']}`}>
          <div className={`${styles.flower__leafs} ${styles['flower__leafs--2']}`}>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--1']}`}></div>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--2']}`}></div>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--3']}`}></div>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--4']}`}></div>
            <div className={styles['flower__white-circle']}></div>

            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className={`${styles.flower__light} ${styles[`flower__light--${i}`]}`}></div>
            ))}
          </div>
          <div className={styles.flower__line}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={`${styles.flower__line__leaf} ${styles[`flower__line__leaf--${i}`]}`}></div>
            ))}
          </div>
        </div>

        {/* Flower 3 */}
        <div className={`${styles.flower} ${styles['flower--3']}`}>
          <div className={`${styles.flower__leafs} ${styles['flower__leafs--3']}`}>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--1']}`}></div>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--2']}`}></div>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--3']}`}></div>
            <div className={`${styles.flower__leaf} ${styles['flower__leaf--4']}`}></div>
            <div className={styles['flower__white-circle']}></div>

            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className={`${styles.flower__light} ${styles[`flower__light--${i}`]}`}></div>
            ))}
          </div>
          <div className={styles.flower__line}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={`${styles.flower__line__leaf} ${styles[`flower__line__leaf--${i}`]}`}></div>
            ))}
          </div>
        </div>

        {/* Grass and other elements */}
        <div className={styles.grow_ans} style={{ '--d': '1.2s' } as React.CSSProperties}>
          <div className={styles.flower__g_long}>
            <div className={styles.flower__g_long__top}></div>
            <div className={styles.flower__g_long__bottom}></div>
          </div>
        </div>

        <div className={styles.growing_grass}>
          <div className={`${styles.flower__grass} ${styles['flower__grass--1']}`}>
            <div className={styles['flower__grass--top']}></div>
            <div className={styles['flower__grass--bottom']}></div>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className={`${styles.flower__grass__leaf} ${styles[`flower__grass__leaf--${i}`]}`}></div>
            ))}
            <div className={styles.flower__grass__overlay}></div>
          </div>
        </div>

        <div className={styles.growing_grass}>
          <div className={`${styles.flower__grass} ${styles['flower__grass--2']}`}>
            <div className={styles['flower__grass--top']}></div>
            <div className={styles['flower__grass--bottom']}></div>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className={`${styles.flower__grass__leaf} ${styles[`flower__grass__leaf--${i}`]}`}></div>
            ))}
            <div className={styles.flower__grass__overlay}></div>
          </div>
        </div>

        {/* Right grass elements */}
        <div className={styles.grow_ans} style={{ '--d': '2.4s' } as React.CSSProperties}>
          <div className={`${styles.flower__g_right} ${styles['flower__g_right--1']}`}>
            <div className={styles.leaf}></div>
          </div>
        </div>

        <div className={styles.grow_ans} style={{ '--d': '2.8s' } as React.CSSProperties}>
          <div className={`${styles.flower__g_right} ${styles['flower__g_right--2']}`}>
            <div className={styles.leaf}></div>
          </div>
        </div>

        {/* Front grass */}
        <div className={styles.grow_ans} style={{ '--d': '2.8s' } as React.CSSProperties}>
          <div className={styles.flower__g_front}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className={`${styles.flower__g_front__leaf_wrapper} ${styles[`flower__g_front__leaf_wrapper--${i}`]}`}>
                <div className={styles.flower__g_front__leaf}></div>
              </div>
            ))}
            <div className={styles.flower__g_front__line}></div>
          </div>
        </div>

        {/* FR grass */}
        <div className={styles.grow_ans} style={{ '--d': '3.2s' } as React.CSSProperties}>
          <div className={styles.flower__g_fr}>
            <div className={styles.leaf}></div>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className={`${styles.flower__g_fr__leaf} ${styles[`flower__g_fr__leaf--${i}`]}`}></div>
            ))}
          </div>
        </div>

        {/* Long grass groups */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((groupIndex) => (
          <div key={groupIndex} className={`${styles.long_g} ${styles[`long_g--${groupIndex}`]}`}>
            {[
              { d: groupIndex === 0 ? '3s' : groupIndex === 1 ? '3.6s' : groupIndex === 2 ? '4s' : groupIndex === 3 ? '4s' : groupIndex === 4 ? '4s' : groupIndex === 5 ? '4s' : groupIndex === 6 ? '4.2s' : '3s', leaf: 0 },
              { d: groupIndex === 0 ? '2.2s' : groupIndex === 1 ? '3.8s' : groupIndex === 2 ? '4.2s' : groupIndex === 3 ? '4.2s' : groupIndex === 4 ? '4.2s' : groupIndex === 5 ? '4.2s' : groupIndex === 6 ? '4.4s' : '3.2s', leaf: 1 },
              { d: groupIndex === 0 ? '3.4s' : groupIndex === 1 ? '4s' : groupIndex === 2 ? '4.4s' : groupIndex === 3 ? '3s' : groupIndex === 4 ? '3s' : groupIndex === 5 ? '3s' : groupIndex === 6 ? '4.6s' : '3.5s', leaf: 2 },
              { d: groupIndex === 0 ? '3.6s' : groupIndex === 1 ? '4.2s' : groupIndex === 2 ? '4.6s' : groupIndex === 3 ? '3.6s' : groupIndex === 4 ? '3.6s' : groupIndex === 5 ? '3.6s' : groupIndex === 6 ? '4.8s' : '3.6s', leaf: 3 }
            ].map((item, idx) => (
              <div key={idx} className={styles.grow_ans} style={{ '--d': item.d } as React.CSSProperties}>
                <div className={`${styles.leaf} ${styles[`leaf--${item.leaf}`]}`}></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
