import React,{ useState } from 'react';
import styles from './SignUp.module.css';  

const SignUp = ({ onSignUpSuccess }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const Signup = (e) => {
    e.preventDefault();
    if (  email  &&  password) {
        window.location.href = 'https://www.bmw.com';
      } else {
        alert('Please fill in required details');
    }
    
  };

  return (
    <div className={styles.card}>
      <div className={styles.signupContainer}>
        <h2 className={styles.signupHeader}>Sign Up</h2>
        <small>Already have an account?</small>
        <a href="#" onClick={onSignUpSuccess}> login here</a>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Name</label>
          <input
            type="text"
            id="username"
            name="username"
            className={styles.input}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Email Id</label>
          <input
            type="email"
            id="email"
            name="email"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Password</label>
          <input
            type="password"
            id="password"
            name="password"
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className={styles.signupButton} onClick={Signup}>Submit</button>
      </div>
    </div>
  );
};




export default SignUp;




