import React, { useState, useEffect } from 'react';

function SmartCounter() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  const increase = () => {
    if (count < 10) {
      setCount(count + 1);
    }
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  useEffect(() => {
    if (count === 10) {
      setMessage('Достигнуто максимальное значение!');
    } else if (count === 0) {
      setMessage('Достигнуто минимальное значение!');
    } else {
      setMessage('');
    }
  }, [count]);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>SmartCounter</h2>
      <p>Текущее значение: {count}</p>
      
      <div>
        <button onClick={increase}>Увеличить</button>
        <button onClick={decrease}>Уменьшить</button>
        <button onClick={reset}>Сбросить</button>
      </div>

      {message && (
        <p style={{ color: 'red', fontWeight: 'bold' }}>{message}</p>
      )}
    </div>
  );
}

export default SmartCounter;
