import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export const SzallasCreate = () => {
  const [formData, setFormData] = useState({
    name: '',
    hostname: '',
    location: '',
    price: '',
    minimum_nights: '',
  });
  const navigate = useNavigate();
  const token = localStorage.getItem('jwt_token');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        'https://szallasjwt.sulla.hu/data',
        {
          ...formData,
          price: Number(formData.price),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      navigate('/szallasok');
    } catch (error) {
      console.error('Létrehozási hiba:', error);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '500px' }}>
      <h2>Új szállás létrehozása</h2>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Szállás neve (name)</label>
          <input type="text" name="name" className="form-control" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Szállásadó (hostname)</label>
          <input type="text" name="hostname" className="form-control" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Helyszín (location)</label>
          <input type="text" name="location" className="form-control" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Ár (price)</label>
          <input type="number" name="price" className="form-control" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Minimum éjszakák (minimum_nights)</label>
          <input type="text" name="minimum_nights" className="form-control" onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-success me-2">Mentés</button>
        <Link to="/szallasok" className="btn btn-secondary">Mégse</Link>
      </form>
    </div>
  );
};