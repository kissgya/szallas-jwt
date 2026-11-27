import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('https://szallasjwt.sulla.hu/login', {
        username,
        password,
      });
      localStorage.setItem('jwt_token', response.data.token);
      navigate('/szallasok');
    } catch (err) {
      console.error('Bejelentkezési hiba:', err);
      setError('Hibás felhasználónév vagy jelszó!');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '420px' }}>
      <div className="card shadow-sm p-4">
        <h2 className="text-center mb-4">Bejelentkezés</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Felhasználónév</label>
            <input
              type="text"
              className="form-control"
              placeholder="user"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Jelszó</label>
            <input
              type="password"
              className="form-control"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Belépés
          </button>
        </form>
      </div>
    </div>
  );
};