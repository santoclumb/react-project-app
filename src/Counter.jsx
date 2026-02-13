import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Компонент Counter смонтирован');
  }, []);

  useEffect(() => {
    if (count !== 0) { 
      console.log(`Значение счётчика изменилось: ${count}`);
    }
  }, [count]);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>Counter</h2>
      <p>Текущее значение: {count}</p>
      
      <div>
        <button onClick={increment}>Увеличить на 1</button>
        <button onClick={decrement}>Уменьшить на 1</button>
      </div>
    </div>
  );
}

export default Counter;
