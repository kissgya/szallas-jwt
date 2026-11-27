import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { Login } from './Login';
import { SzallasList } from './SzallasList';
import { SzallasSingle } from './SzallasSingle';
import { SzallasCreate } from './SzallasCreate';
import { SzallasMod } from './SzallasMod';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('jwt_token');

  const handleLogout = () => {
    localStorage.removeItem('jwt_token');
    navigate('/');
  };

  if (!token) return null;

  return (
    <nav className="navbar navbar-expand-sm navbar-dark bg-dark px-3">
      <span className="navbar-brand">Szállás JWT</span>
      <div className="navbar-nav me-auto">
        <NavLink to="/szallasok" className="nav-link">
          Szállások
        </NavLink>
        <NavLink to="/uj-szallas" className="nav-link">
          Új szállás
        </NavLink>
      </div>
      <button onClick={handleLogout} className="btn btn-outline-light btn-sm">
        Kijelentkezés
      </button>
    </nav>
  );
};

export const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/szallasok" element={<SzallasList />} />
        <Route path="/szallas/:id" element={<SzallasSingle />} />
        <Route path="/uj-szallas" element={<SzallasCreate />} />
        <Route path="/szallas-mod/:id" element={<SzallasMod />} />
      </Routes>
    </>
  );
};