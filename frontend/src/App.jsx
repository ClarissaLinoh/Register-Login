import { useState } from 'react'
import './App.css'

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleAction = async (endpoint) => {
    try {
      const response = await fetch(`http://localhost:8080/api/auth/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const result = await response.text();
      setMessage(result);
    } catch (error) {
      setMessage("Gagal menyambung ke server. Pastikan Backend & MySQL menyala!");
    }
  };

  return (
    <div className="auth-container">
      <h1>Simple Auth App</h1>
      <div className="card">
        <input 
          type="text" 
          placeholder="Username" 
          value={username}
          onChange={(e) => setUsername(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
        />
        <div className="button-group">
          <button onClick={() => handleAction('login')}>Login</button>
          <button onClick={() => handleAction('register')} className="secondary">Register</button>
        </div>
        {message && <p className="status-message">{message}</p>}
      </div>
    </div>
  )
}

export default App