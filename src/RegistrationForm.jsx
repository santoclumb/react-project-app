import React, { useState, useEffect } from 'react';

function RegistrationForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const nameValid = name.length >= 3;
    const emailValid = email.includes('@');
    const passwordValid = password.length >= 6;

    if (nameValid && emailValid && passwordValid) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [name, email, password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      setSubmitted(true);
      console.log('Форма отправлена:', { name, email, password });
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>Форма регистрации</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>
            Имя:
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ marginLeft: '10px' }}
            />
          </label>
          {name.length > 0 && name.length < 3 && (
            <p style={{ color: 'red', fontSize: '12px' }}>Минимум 3 символа</p>
          )}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>
            Email:
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ marginLeft: '10px' }}
            />
          </label>
          {email.length > 0 && !email.includes('@') && (
            <p style={{ color: 'red', fontSize: '12px' }}>Email должен содержать @</p>
          )}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>
            Пароль:
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ marginLeft: '10px' }}
            />
          </label>
          {password.length > 0 && password.length < 6 && (
            <p style={{ color: 'red', fontSize: '12px' }}>Минимум 6 символов</p>
          )}
        </div>

        <button type="submit" disabled={!isValid}>
          Отправить
        </button>
      </form>

      {submitted && (
        <p style={{ color: 'green', fontWeight: 'bold', marginTop: '10px' }}>
          Форма успешно отправлена!
        </p>
      )}
    </div>
  );
}

export default RegistrationForm;
