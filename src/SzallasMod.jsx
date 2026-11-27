import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';

export const SzallasMod = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    hostname: '',
    location: '',
    price: '',
    minimum_nights: '',
  });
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
      .then((res) => setFormData(res.data))
      .catch((err) => console.error('Betöltési hiba:', err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `https://szallasjwt.sulla.hu/data/${id}`,
        {
          name: formData.name,
          hostname: formData.hostname,
          location: formData.location,
          price: Number(formData.price),
          minimum_nights: formData.minimum_nights,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      navigate('/szallasok');
    } catch (error) {
      console.error('Módosítási hiba:', error);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '500px' }}>
      <h2>Szállás módosítása</h2>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Szállás neve</label>
          <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Szállásadó</label>
          <input type="text" name="hostname" className="form-control" value={formData.hostname} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Helyszín</label>
          <input type="text" name="location" className="form-control" value={formData.location} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Ár</label>
          <input type="number" name="price" className="form-control" value={formData.price} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Minimum éjszakák</label>
          <input type="text" name="minimum_nights" className="form-control" value={formData.minimum_nights} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-warning me-2">Módosítás mentése</button>
        <Link to="/szallasok" className="btn btn-secondary">Mégse</Link>
      </form>
    </div>
  );
};