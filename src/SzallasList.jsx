import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export const SzallasList = () => {
  const [szallasok, setSzallasok] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('jwt_token');

  const fetchSzallasok = async () => {
    if (!token) {
      navigate('/');
      return;
    }
    try {
      const response = await axios.get('https://szallasjwt.sulla.hu/data', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSzallasok(response.data);
    } catch (error) {
      console.error('Lekérdezési hiba:', error);
      if (error.response && (error.response.status === 401 || error.response.status === 403)) {
        localStorage.removeItem('jwt_token');
        navigate('/');
      }
    }
  };

  useEffect(() => {
    fetchSzallasok();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Biztosan törölni szeretnéd ezt a szállást?')) return;
    try {
      await axios.delete(`https://szallasjwt.sulla.hu/data/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchSzallasok();
    } catch (error) {
      console.error('Törlési hiba:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Szállások listája</h2>
      <div className="row">
        {szallasok.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{item.location}</h6>
                <p className="card-text mb-1"><strong>Szállásadó:</strong> {item.hostname}</p>
                <p className="card-text mb-1"><strong>Ár:</strong> {item.price} Ft</p>
                <p className="card-text"><strong>Min. éjszakák:</strong> {item.minimum_nights}</p>
              </div>
              <div className="card-footer d-flex justify-content-between">
                <Link to={`/szallas/${item.id}`} className="btn btn-sm btn-outline-primary" title="Részletek">
                  <i className="bi bi-eye"></i>
                </Link>
                <Link to={`/szallas-mod/${item.id}`} className="btn btn-sm btn-outline-warning" title="Módosítás">
                  <i className="bi bi-pencil"></i>
                </Link>
                <button onClick={() => handleDelete(item.id)} className="btn btn-sm btn-outline-danger" title="Törlés">
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};