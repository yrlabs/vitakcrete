import React, { useState, useEffect } from "react";
import styles from "../css/Loader.module.css";

const bit = () => (Math.random() > 0.5 ? "1" : "0");
const makeBinaryTimecode = () =>
  `${bit()}${bit()}:${bit()}${bit()}:${bit()}${bit()}`;

function Loader() {
  const [code, setCode] = useState(makeBinaryTimecode);

  useEffect(() => {
    const interval = setInterval(() => {
      setCode(makeBinaryTimecode());
    }, 65); // speed in ms — try 45 for frantic, 100 for slower

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.overlay}>
      <div className={styles.timecode} aria-label="Loading">
        {code}
      </div>
    </div>
  );
}

export default Loader;
