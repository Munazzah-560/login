import React, { useState } from 'react';
import './App.css';
import SignUp from './Component/SignUp/SignUp'
import Login from './Component/Login/Login'




function App() {
  const [currentForm, setCurrentForm] = useState('signup'); 

  const showLoginForm = () => {
    setCurrentForm('login'); 
  };
  return (
    <div className="App">
      {currentForm === 'signup' ? (
        <SignUp onSignUpSuccess={showLoginForm} />
      ) : (
        <Login /> 
      )}
     
      </div>
  );
}

export default App;