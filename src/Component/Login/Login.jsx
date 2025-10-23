import React, { useState } from 'react';
import styles from './Login.module.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();


    if (  email === email && password==email) {
      window.location.href = 'https://www.bmw.com';
    } else {
      alert('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.loginContainer}>
        <h2 className={styles.loginHeader}>Login</h2>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Email Id</label>
          <input
            type="email"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.value)}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Password</label>
          <input
            type="password"
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.value)}
          />
        </div>

        <button type="submit" className={styles.loginButton} onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
};





export default Login;


