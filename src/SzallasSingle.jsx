import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';

export const SzallasSingle = () => {
  const { id } = useParams();
  const [szallas, setSzallas] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem('jwt_token');

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    axios
      .get(`https://szallasjwt.sulla.hu/data/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setSzallas(res.data))
      .catch((err) => console.error('Hiba:', err));
  }, [id]);

  if (!szallas) return <div className="container mt-4">Betöltés...</div>;

  return (
    <div className="container mt-4" style={{ maxWidth: '500px' }}>
      <div className="card shadow-sm p-4">
        <h3>{szallas.name}</h3>
        <p className="text-muted">{szallas.location}</p>
        <hr />
        <p><strong>ID:</strong> {szallas.id}</p>
        <p><strong>Szállásadó:</strong> {szallas.hostname}</p>
        <p><strong>Ár:</strong> {szallas.price} Ft</p>
        <p><strong>Minimum éjszakák:</strong> {szallas.minimum_nights}</p>
        <Link to="/szallasok" className="btn btn-secondary mt-2">
          Vissza a listához
        </Link>
      </div>
    </div>
  );
};