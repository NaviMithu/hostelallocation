const API_BASE_URL = 'http://localhost:8080/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Room Categories API
export const roomCategoryAPI = {
  getAll: () => fetch(`${API_BASE_URL}/room-categories`).then(handleResponse),
  getById: (id) => fetch(`${API_BASE_URL}/room-categories/${id}`).then(handleResponse),
  create: (data) => fetch(`${API_BASE_URL}/room-categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),
  delete: (id) => fetch(`${API_BASE_URL}/room-categories/${id}`, {
    method: 'DELETE'
  }).then(async response => {
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP error! status: ${response.status}`);
    }
    return response;
  })
};

// Rooms API
export const roomAPI = {
  getAll: () => fetch(`${API_BASE_URL}/rooms`).then(handleResponse),
  getById: (id) => fetch(`${API_BASE_URL}/rooms/${id}`).then(handleResponse),
  create: (data) => fetch(`${API_BASE_URL}/rooms`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),
  update: (id, data) => fetch(`${API_BASE_URL}/rooms/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),
  delete: (id) => fetch(`${API_BASE_URL}/rooms/${id}`, {
    method: 'DELETE'
  }).then(async response => {
    if (!response.ok) {
      // Try to get error message from response body
      const text = await response.text();
      throw new Error(text || `HTTP error! status: ${response.status}`);
    }
    // DELETE returns 204 No Content, so no body to parse
    return response;
  })
};

// Guests/Tenants API
export const guestAPI = {
  getAll: () => fetch(`${API_BASE_URL}/guests`).then(handleResponse),
  getById: (id) => fetch(`${API_BASE_URL}/guests/${id}`).then(handleResponse),
  create: (data) => fetch(`${API_BASE_URL}/guests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),
  update: (id, data) => fetch(`${API_BASE_URL}/guests/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),
  delete: (id) => fetch(`${API_BASE_URL}/guests/${id}`, {
    method: 'DELETE'
  }).then(async response => {
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP error! status: ${response.status}`);
    }
    return response;
  })
};

// Bookings API
export const bookingAPI = {
  getAll: () => fetch(`${API_BASE_URL}/bookings`).then(handleResponse),
  getById: (id) => fetch(`${API_BASE_URL}/bookings/${id}`).then(handleResponse),
  create: (data) => fetch(`${API_BASE_URL}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),
  delete: (id) => fetch(`${API_BASE_URL}/bookings/${id}`, {
    method: 'DELETE'
  }).then(async response => {
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP error! status: ${response.status}`);
    }
    return response;
  })
};

// Payments API
export const paymentAPI = {
  getAll: () => fetch(`${API_BASE_URL}/payments`).then(handleResponse),
  getById: (id) => fetch(`${API_BASE_URL}/payments/${id}`).then(handleResponse),
  create: (data) => fetch(`${API_BASE_URL}/payments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),
  delete: (id) => fetch(`${API_BASE_URL}/payments/${id}`, {
    method: 'DELETE'
  }).then(async response => {
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP error! status: ${response.status}`);
    }
    return response;
  })
};







