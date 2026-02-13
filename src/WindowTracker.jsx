import React, { useState, useEffect } from 'react';

function WindowTracker() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [windowHeight, setWindowHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setWindowHeight(window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>WindowTracker</h2>
      <p>Ширина окна: {windowWidth}px</p>
      <p>Высота окна: {windowHeight}px</p>
    </div>
  );
}

export default WindowTracker;
