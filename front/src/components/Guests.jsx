import { useState, useEffect } from 'react';
import { guestAPI } from '../services/api';

function Guests() {
  const [guests, setGuests] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadGuests();
  }, []);

  const loadGuests = async () => {
    try {
      const data = await guestAPI.getAll();
      setGuests(data);
    } catch (error) {
      console.error('Error loading guests:', error);
      setGuests([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      await guestAPI.create(formData);
      setFormData({ name: '', phone: '', email: '' });
      loadGuests(); // Reload to get updated data from backend
    } catch (error) {
      console.error('Error creating guest:', error);
      alert('Error creating guest: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this guest?')) return;
    try {
      await guestAPI.delete(id);
      loadGuests(); // Reload to get updated data from backend
    } catch (error) {
      console.error('Error deleting guest:', error);
      alert('Error deleting guest: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Guests/Tenants Management</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>Name: </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Phone: </label>
          <input
            type="text"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Email: </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Guest'}
        </button>
      </form>

      <div>
        <h3>All Guests</h3>
        {guests.length === 0 ? (
          <p>No guests found. Add one above.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f0f0f0' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Phone</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Email</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {guests.map((guest) => (
                <tr key={guest.tenantId}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{guest.tenantId}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{guest.name}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{guest.phone}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{guest.email}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button onClick={() => handleDelete(guest.tenantId)} style={{ color: 'red', cursor: 'pointer' }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Guests;




