import React from 'react';
import SmartCounter from './SmartCounter';
import ControlledTimer from './ControlledTimer';
import WindowTracker from './WindowTracker';
import RegistrationForm from './RegistrationForm';
import Counter from './Counter';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Лабораторная работа 3.2 Управление состоянием в React</h1>
      
      <h3>Задание 1: SmartCounter</h3>
      <SmartCounter />
      
      <h3>Задание 2: ControlledTimer</h3>
      <ControlledTimer />
      
      <h3>Задание 3: WindowTracker</h3>
      <WindowTracker />
      
      <h3>Задание 4: Форма регистрации</h3>
      <RegistrationForm />
      
      <h3>Задание 5: Counter</h3>
      <Counter />
    </div>
  );
}

export default App;
