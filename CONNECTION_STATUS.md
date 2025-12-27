# Connection Status

## ✅ Both Servers Are Running!

### Backend (Spring Boot)
- **Status**: ✅ Running
- **Port**: 8080
- **Process ID**: 7440
- **URL**: http://localhost:8080
- **API Base URL**: http://localhost:8080/api

### Frontend (React)
- **Status**: ✅ Running  
- **Port**: 5173
- **Process ID**: 9628
- **URL**: http://localhost:5173

## REST API Connection

The frontend and backend are **connected via REST API**:

- Frontend API Service: `front/src/services/api.js`
- Backend API Base URL: `http://localhost:8080/api`
- CORS Configuration: Enabled in all controllers for `http://localhost:5173`

## API Endpoints Available

### Room Categories
- `GET /api/room-categories` - List all categories
- `POST /api/room-categories` - Create category
- `GET /api/room-categories/{id}` - Get category by ID

### Rooms
- `GET /api/rooms` - List all rooms
- `POST /api/rooms` - Create room
- `GET /api/rooms/{id}` - Get room by ID
- `PUT /api/rooms/{id}` - Update room
- `DELETE /api/rooms/{id}` - Delete room

### Guests
- `GET /api/guests` - List all guests
- `POST /api/guests` - Create guest
- `GET /api/guests/{id}` - Get guest by ID
- `PUT /api/guests/{id}` - Update guest

### Bookings
- `GET /api/bookings` - List all bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/{id}` - Get booking by ID

### Payments
- `GET /api/payments` - List all payments
- `POST /api/payments` - Process payment
- `GET /api/payments/{id}` - Get payment by ID

## How to Access

1. Open your browser and go to: **http://localhost:5173**
2. The React frontend will automatically connect to the backend API
3. You can start managing room categories, rooms, guests, bookings, and payments

## Verification

To verify the connection is working:
1. Open the browser console (F12)
2. Navigate to the Network tab
3. Use the application - you should see API calls to `http://localhost:8080/api/*`
4. All API calls should return status 200 (success)

## Troubleshooting

If the frontend cannot connect to the backend:
1. Make sure both servers are running
2. Check that backend is on port 8080
3. Check that frontend is on port 5173
4. Verify CORS is enabled (already configured in controllers)
5. Check browser console for any CORS errors













