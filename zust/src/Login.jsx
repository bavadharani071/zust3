import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from './Store';
 import './App.css';

function Login() {
  const [name, setName] = useState('');
  const setUsername = useUserStore((state) => state.setUsername);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (name.trim() !== '') {
      setUsername(name);
      navigate('/dashboard');
    } else {
      alert('Please enter a username');
    }
  };

  return (
    <div className="login-container">
      <h1>Login Page</h1>
      <input
        type="text"
        placeholder="Enter your username"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;


