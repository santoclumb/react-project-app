import React, { useState, useEffect } from 'react';

function ControlledTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => {
      clearInterval(interval);
    };
  }, [isActive]);

  const handleStart = () => {
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setSeconds(0);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>ControlledTimer</h2>
      <p>Прошло секунд: {seconds}</p>
      
      <div>
        <button onClick={handleStart}>Старт</button>
        <button onClick={handlePause}>Пауза</button>
        <button onClick={handleReset}>Сброс</button>
      </div>
    </div>
  );
}

export default ControlledTimer;
