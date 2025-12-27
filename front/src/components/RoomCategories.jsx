import { useState, useEffect } from 'react';
import { roomCategoryAPI } from '../services/api';

function RoomCategories() {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await roomCategoryAPI.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
      // Show empty state on error
      setCategories([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!categoryName.trim()) return;

    setLoading(true);
    try {
      await roomCategoryAPI.create({ categoryName: categoryName.trim() });
      setCategoryName('');
      loadCategories(); // Reload to get updated data from backend
    } catch (error) {
      console.error('Error creating category:', error);
      alert('Error creating category: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    try {
      await roomCategoryAPI.delete(id);
      loadCategories(); // Reload to get updated data from backend
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Error deleting category: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Room Categories</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Category Name (e.g., Single, Double, Dormitory)"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          style={{ padding: '8px', marginRight: '10px', width: '300px' }}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Category'}
        </button>
      </form>

      <div>
        <h3>All Categories</h3>
        {categories.length === 0 ? (
          <p>No categories found. Add one above.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f0f0f0' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Category Name</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.categoryId}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cat.categoryId}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cat.categoryName}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button onClick={() => handleDelete(cat.categoryId)} style={{ color: 'red', cursor: 'pointer' }}>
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

export default RoomCategories;




