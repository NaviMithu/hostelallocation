import { useState, useEffect } from 'react';
import { bookingAPI, roomAPI, guestAPI } from '../services/api';

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [guests, setGuests] = useState([]);
  const [formData, setFormData] = useState({
    room: { roomId: '' },
    tenant: { tenantId: '' },
    checkInDate: '',
    checkOutDate: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBookings();
    loadRooms();
    loadGuests();
  }, []);

  const loadBookings = async () => {
    try {
      const data = await bookingAPI.getAll();
      setBookings(data);
    } catch (error) {
      console.error('Error loading bookings:', error);
      setBookings([]);
    }
  };

  const loadRooms = async () => {
    try {
      const data = await roomAPI.getAll();
      setRooms(data.filter(r => r.available));
    } catch (error) {
      console.error('Error loading rooms:', error);
      setRooms([]);
    }
  };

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
    if (!formData.room.roomId || !formData.tenant.tenantId || !formData.checkInDate || !formData.checkOutDate) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const bookingData = {
        room: { roomId: parseInt(formData.room.roomId) },
        tenant: { tenantId: parseInt(formData.tenant.tenantId) },
        checkInDate: formData.checkInDate,
        checkOutDate: formData.checkOutDate
      };
      await bookingAPI.create(bookingData);
      setFormData({
        room: { roomId: '' },
        tenant: { tenantId: '' },
        checkInDate: '',
        checkOutDate: ''
      });
      loadBookings(); // Reload to get updated data from backend
      loadRooms(); // Reload rooms in case availability changed
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Error creating booking: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;
    try {
      await bookingAPI.delete(id);
      loadBookings(); // Reload to get updated data from backend
      loadRooms(); // Reload rooms in case availability changed
    } catch (error) {
      console.error('Error deleting booking:', error);
      alert('Error deleting booking: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Bookings Management</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>Room: </label>
          <select
            value={formData.room.roomId}
            onChange={(e) => setFormData({ ...formData, room: { roomId: e.target.value } })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          >
            <option value="">Select Room</option>
            {rooms.map((room) => (
              <option key={room.roomId} value={room.roomId}>
                {room.roomNumber} - ${room.pricePerNight}/night
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Guest: </label>
          <select
            value={formData.tenant.tenantId}
            onChange={(e) => setFormData({ ...formData, tenant: { tenantId: e.target.value } })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          >
            <option value="">Select Guest</option>
            {guests.map((guest) => (
              <option key={guest.tenantId} value={guest.tenantId}>
                {guest.name} - {guest.phone}
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Check-in Date: </label>
          <input
            type="date"
            value={formData.checkInDate}
            onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Check-out Date: </label>
          <input
            type="date"
            value={formData.checkOutDate}
            onChange={(e) => setFormData({ ...formData, checkOutDate: e.target.value })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Booking'}
        </button>
      </form>

      <div>
        <h3>All Bookings</h3>
        {bookings.length === 0 ? (
          <p>No bookings found. Create one above.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f0f0f0' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Room</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Guest</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Check-in</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Check-out</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.bookingId}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{booking.bookingId}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    {booking.room?.roomNumber || 'N/A'}
                  </td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    {booking.tenant?.name || 'N/A'}
                  </td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{booking.checkInDate}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{booking.checkOutDate}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button onClick={() => handleDelete(booking.bookingId)} style={{ color: 'red', cursor: 'pointer' }}>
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

export default Bookings;




