import React, { useState, useEffect } from "react";
import styles from "../css/Loader.module.css";

const SEGMENTS = {
  a: "14,12 22,4 78,4 86,12 78,20 22,20",
  b: "88,14 96,22 96,80 88,88 80,80 80,22",
  c: "88,92 96,100 96,158 88,166 80,158 80,100",
  d: "14,168 22,160 78,160 86,168 78,176 22,176",
  e: "12,92 20,100 20,158 12,166 4,158 4,100",
  f: "12,14 20,22 20,80 12,88 4,80 4,22",
  g: "14,90 22,82 78,82 86,90 78,98 22,98",
};

const DIGIT_MAP = {
  0: ["a", "b", "c", "d", "e", "f"],
  1: ["b", "c"],
};

const makeBits = () =>
  Array.from({ length: 6 }, () => (Math.random() > 0.5 ? 1 : 0));

function SevenSegmentDigit({ value }) {
  const active = DIGIT_MAP[value];
  return (
    <svg viewBox="0 0 100 180" className={styles.digit} aria-hidden="true">
      {Object.entries(SEGMENTS).map(([key, points]) => (
        <polygon
          key={key}
          points={points}
          className={active.includes(key) ? styles.on : styles.off}
        />
      ))}
    </svg>
  );
}

function Colon() {
  return (
    <svg viewBox="0 0 36 180" className={styles.colon} aria-hidden="true">
      <rect x="10" y="48" width="16" height="16" rx="2" className={styles.on} />
      <rect x="10" y="116" width="16" height="16" rx="2" className={styles.on} />
    </svg>
  );
}

function Loader() {
  const [bits, setBits] = useState(makeBits);

  useEffect(() => {
    const interval = setInterval(() => {
      setBits(makeBits());
    }, 70);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.overlay} role="status" aria-label="Loading">
      <div className={styles.display}>
        <SevenSegmentDigit value={bits[0]} />
        <SevenSegmentDigit value={bits[1]} />
        <Colon />
        <SevenSegmentDigit value={bits[2]} />
        <SevenSegmentDigit value={bits[3]} />
        <Colon />
        <SevenSegmentDigit value={bits[4]} />
        <SevenSegmentDigit value={bits[5]} />
      </div>
      <p className={styles.name}>Youngjun Chang</p>
    </div>
  );
}

export default Loader;
