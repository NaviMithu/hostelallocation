import { useState, useEffect } from 'react';
import { paymentAPI, bookingAPI } from '../services/api';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    booking: { bookingId: '' },
    amount: '',
    paymentMethod: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPayments();
    loadBookings();
  }, []);

  const loadPayments = async () => {
    try {
      const data = await paymentAPI.getAll();
      setPayments(data);
    } catch (error) {
      console.error('Error loading payments:', error);
      setPayments([]);
    }
  };

  const loadBookings = async () => {
    try {
      const data = await bookingAPI.getAll();
      setBookings(data);
    } catch (error) {
      console.error('Error loading bookings:', error);
      setBookings([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.booking.bookingId || !formData.amount || !formData.paymentMethod) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const paymentData = {
        booking: { bookingId: parseInt(formData.booking.bookingId) },
        amount: parseFloat(formData.amount),
        paymentMethod: formData.paymentMethod
      };
      await paymentAPI.create(paymentData);
      setFormData({
        booking: { bookingId: '' },
        amount: '',
        paymentMethod: ''
      });
      loadPayments(); // Reload to get updated data from backend
    } catch (error) {
      console.error('Error processing payment:', error);
      alert('Error processing payment: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this payment?')) return;
    try {
      await paymentAPI.delete(id);
      loadPayments(); // Reload to get updated data from backend
    } catch (error) {
      console.error('Error deleting payment:', error);
      alert('Error deleting payment: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Payments Management</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>Booking: </label>
          <select
            value={formData.booking.bookingId}
            onChange={(e) => setFormData({ ...formData, booking: { bookingId: e.target.value } })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          >
            <option value="">Select Booking</option>
            {bookings.map((booking) => (
              <option key={booking.bookingId} value={booking.bookingId}>
                Booking #{booking.bookingId} - {booking.tenant?.name} - Room {booking.room?.roomNumber}
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Amount: </label>
          <input
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Payment Method: </label>
          <select
            value={formData.paymentMethod}
            onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
            style={{ padding: '8px', marginLeft: '10px', width: '300px' }}
            required
          >
            <option value="">Select Payment Method</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="PayPal">PayPal</option>
            <option value="Cash">Cash</option>
          </select>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Process Payment'}
        </button>
      </form>

      <div>
        <h3>All Payments</h3>
        {payments.length === 0 ? (
          <p>No payments found. Process one above.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f0f0f0' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Booking ID</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Amount</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Payment Method</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.paymentId}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{payment.paymentId}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    {payment.booking?.bookingId || 'N/A'}
                  </td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>${payment.amount}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{payment.paymentMethod}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button onClick={() => handleDelete(payment.paymentId)} style={{ color: 'red', cursor: 'pointer' }}>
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

export default Payments;




