import { useState, useEffect } from 'react';
import { roomAPI, roomCategoryAPI } from '../services/api';

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    roomNumber: '',
    pricePerNight: '',
    available: true,
    roomCategory: { categoryId: '' }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadRooms();
    loadCategories();
  }, []);

  const loadRooms = async () => {
    try {
      const data = await roomAPI.getAll();
      setRooms(data);
    } catch (error) {
      console.error('Error loading rooms:', error);
      setRooms([]);
    }
  };

  const loadCategories = async () => {
    try {
      const data = await roomCategoryAPI.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
      setCategories([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.roomNumber || !formData.pricePerNight || !formData.roomCategory.categoryId) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const roomData = {
        roomNumber: formData.roomNumber,
        pricePerNight: parseFloat(formData.pricePerNight),
        available: formData.available,
        roomCategory: { categoryId: parseInt(formData.roomCategory.categoryId) }
      };
      await roomAPI.create(roomData);
      setFormData({
        roomNumber: '',
        pricePerNight: '',
        available: true,
        roomCategory: { categoryId: '' }
      });
      loadRooms(); // Reload to get updated data from backend
    } catch (error) {
      console.error('Error creating room:', error);
      alert('Error creating room: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this room?')) return;
    try {
      await roomAPI.delete(id);
      loadRooms(); // Reload to get updated data from backend
    } catch (error) {
      console.error('Error deleting room:', error);
      alert('Error deleting room: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Rooms Management</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>Room Number: </label>
          <input
            type="text"
            value={formData.roomNumber}
            onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
            style={{ padding: '8px', marginLeft: '10px', width: '200px' }}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Price Per Night: </label>
          <input
            type="number"
            step="0.01"
            value={formData.pricePerNight}
            onChange={(e) => setFormData({ ...formData, pricePerNight: e.target.value })}
            style={{ padding: '8px', marginLeft: '10px', width: '200px' }}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Room Category: </label>
          <select
            value={formData.roomCategory.categoryId}
            onChange={(e) => setFormData({ ...formData, roomCategory: { categoryId: e.target.value } })}
            style={{ padding: '8px', marginLeft: '10px', width: '200px' }}
            required
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.categoryId} value={cat.categoryId}>
                {cat.categoryName}
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>
            <input
              type="checkbox"
              checked={formData.available}
              onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
              style={{ marginRight: '5px' }}
            />
            Available
          </label>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Room'}
        </button>
      </form>

      <div>
        <h3>All Rooms</h3>
        {rooms.length === 0 ? (
          <p>No rooms found. Add one above.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f0f0f0' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Room Number</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Price/Night</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Category</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Available</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room.roomId}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{room.roomId}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{room.roomNumber}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>${room.pricePerNight}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    {room.roomCategory?.categoryName || 'N/A'}
                  </td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    {room.available ? 'Yes' : 'No'}
                  </td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button onClick={() => handleDelete(room.roomId)} style={{ color: 'red' }}>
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

export default Rooms;




