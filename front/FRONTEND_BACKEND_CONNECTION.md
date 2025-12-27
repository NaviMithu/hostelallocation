# Frontend-Backend Connection Guide

## ✅ Connection Status: CONNECTED

The frontend (React) is now fully connected to the backend (Spring Boot) using REST API endpoints.

---

## 🔄 How It Works - The Complete Flow

```
┌─────────────┐
│   Browser   │
│  (React UI) │
└──────┬──────┘
       │
       │ HTTP Requests (GET, POST, PUT, DELETE)
       │ JSON Data
       ▼
┌─────────────────────────────────────┐
│     API Service (api.js)            │
│  - roomCategoryAPI                  │
│  - roomAPI                          │
│  - guestAPI                         │
│  - bookingAPI                       │
│  - paymentAPI                       │
└──────┬──────────────────────────────┘
       │
       │ fetch() requests to http://localhost:8080/api/*
       ▼
┌─────────────────────────────────────┐
│   Spring Boot Backend (Port 8080)   │
│                                     │
│  ┌──────────────────────────────┐  │
│  │    Controllers               │  │
│  │  - RoomCategoryController    │  │
│  │  - RoomController            │  │
│  │  - TenantController          │  │
│  │  - BookingController         │  │
│  │  - PaymentController         │  │
│  └──────┬───────────────────────┘  │
│         │                           │
│         ▼                           │
│  ┌──────────────────────────────┐  │
│  │    Services                  │  │
│  │  - RoomCategoryService       │  │
│  │  - RoomService               │  │
│  │  - TenantService             │  │
│  │  - BookingService            │  │
│  │  - PaymentService            │  │
│  └──────┬───────────────────────┘  │
│         │                           │
│         ▼                           │
│  ┌──────────────────────────────┐  │
│  │    Repositories (JPA)        │  │
│  │  - RoomCategoryRepository    │  │
│  │  - RoomRepository            │  │
│  │  - TenantRepository          │  │
│  │  - BookingRepository         │  │
│  │  - PaymentRepository         │  │
│  └──────┬───────────────────────┘  │
│         │                           │
│         ▼                           │
└─────────┼───────────────────────────┘
          │
          ▼
┌─────────────────────────────────────┐
│     MySQL Database (Hostel)         │
│  - room_categories table            │
│  - rooms table                      │
│  - tenants table                    │
│  - bookings table                   │
│  - payments table                   │
└─────────────────────────────────────┘
```

---

## 📡 API Endpoints

### Base URL
```
http://localhost:8080/api
```

### 1. Room Categories API
- **GET** `/api/room-categories` - Get all categories
- **GET** `/api/room-categories/{id}` - Get category by ID
- **POST** `/api/room-categories` - Create new category

**Example Request:**
```javascript
POST http://localhost:8080/api/room-categories
Content-Type: application/json

{
  "categoryName": "Single Room"
}
```

### 2. Rooms API
- **GET** `/api/rooms` - Get all rooms
- **GET** `/api/rooms/{id}` - Get room by ID
- **POST** `/api/rooms` - Create new room
- **PUT** `/api/rooms/{id}` - Update room
- **DELETE** `/api/rooms/{id}` - Delete room

**Example Request:**
```javascript
POST http://localhost:8080/api/rooms
Content-Type: application/json

{
  "roomNumber": "101",
  "pricePerNight": 50.00,
  "available": true,
  "roomCategory": { "categoryId": 1 }
}
```

### 3. Guests/Tenants API
- **GET** `/api/guests` - Get all guests
- **GET** `/api/guests/{id}` - Get guest by ID
- **POST** `/api/guests` - Create new guest
- **PUT** `/api/guests/{id}` - Update guest

**Example Request:**
```javascript
POST http://localhost:8080/api/guests
Content-Type: application/json

{
  "name": "John Doe",
  "phone": "1234567890",
  "email": "john@example.com"
}
```

### 4. Bookings API
- **GET** `/api/bookings` - Get all bookings
- **GET** `/api/bookings/{id}` - Get booking by ID
- **POST** `/api/bookings` - Create new booking

**Example Request:**
```javascript
POST http://localhost:8080/api/bookings
Content-Type: application/json

{
  "room": { "roomId": 1 },
  "tenant": { "tenantId": 1 },
  "checkInDate": "2024-01-15",
  "checkOutDate": "2024-01-20"
}
```

### 5. Payments API
- **GET** `/api/payments` - Get all payments
- **GET** `/api/payments/{id}` - Get payment by ID
- **POST** `/api/payments` - Create new payment

**Example Request:**
```javascript
POST http://localhost:8080/api/payments
Content-Type: application/json

{
  "booking": { "bookingId": 1 },
  "amount": 250.00,
  "paymentMethod": "Credit Card"
}
```

---

## 🔧 Configuration Details

### CORS Configuration
The backend controllers are configured with `@CrossOrigin(origins = "http://localhost:5173")` to allow requests from the frontend development server.

### API Service Location
The API service is located at: `front/src/services/api.js`

This file contains:
- Base URL configuration: `http://localhost:8080/api`
- All API functions for each resource
- Error handling for HTTP responses

---

## 📝 Step-by-Step: How Data Flows

### Example: Creating a Room Category

1. **User Action**: User types "Single Room" and clicks "Add Category" button
2. **Frontend Component**: `RoomCategories.jsx` calls `handleSubmit()`
3. **API Call**: `roomCategoryAPI.create({ categoryName: "Single Room" })`
4. **HTTP Request**: 
   ```
   POST http://localhost:8080/api/room-categories
   Content-Type: application/json
   Body: {"categoryName": "Single Room"}
   ```
5. **Backend Controller**: `RoomCategoryController.createRoomCategory()` receives the request
6. **Backend Service**: `RoomCategoryService.createRoomCategory()` processes the data
7. **Backend Repository**: `RoomCategoryRepository.save()` saves to database
8. **Database**: Data is stored in `room_categories` table in MySQL
9. **Response**: Backend returns the created category as JSON
10. **Frontend Update**: Component calls `loadCategories()` to refresh the list

---

## ✅ How to Verify Connection

### Method 1: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Network tab
3. Perform an action (e.g., add a category)
4. Look for requests to `http://localhost:8080/api/*`
5. Check status code (200 = success, 404/500 = error)

### Method 2: Test API Endpoints Directly
Use curl or Postman to test:
```bash
# Get all room categories
curl http://localhost:8080/api/room-categories

# Should return: [] (empty array if no data) or JSON array
```

### Method 3: Check Backend Logs
When backend is running, you should see:
- SQL queries in console (because `spring.jpa.show-sql=true`)
- No connection errors
- Successful HTTP requests logged

### Method 4: Check Database
1. Open MySQL Workbench
2. Connect to localhost:3306
3. Use database "Hostel"
4. Check tables for new data after creating records in frontend

---

## 🚨 Troubleshooting

### Frontend shows "Error loading..."
**Solution**: 
- Make sure backend is running on port 8080
- Check if MySQL database is running and accessible
- Verify CORS is enabled in backend controllers

### CORS Error in Browser Console
**Solution**: 
- Backend controllers already have `@CrossOrigin(origins = "http://localhost:5173")`
- Make sure frontend is running on port 5173 (default Vite port)
- If using different port, update CORS configuration in backend

### 500 Internal Server Error
**Solution**:
- Check backend console for error messages
- Verify MySQL connection is working
- Check database tables are created (JPA should auto-create them)

### Network Error / Connection Refused
**Solution**:
- Verify backend is running: `http://localhost:8080/api/room-categories` should respond
- Check firewall settings
- Ensure backend and frontend are on same machine (localhost)

---

## 🔗 Connection Summary

| Component | Technology | Port | Purpose |
|-----------|-----------|------|---------|
| Frontend | React (Vite) | 5173 | User Interface |
| Backend | Spring Boot | 8080 | REST API Server |
| Database | MySQL | 3306 | Data Storage |
| API Base URL | - | - | `http://localhost:8080/api` |

**Status**: ✅ **FULLY CONNECTED**
- Frontend sends HTTP requests to backend
- Backend processes requests and saves to database
- Backend returns JSON responses to frontend
- Frontend displays data to user

---

## 📚 Files Involved in Connection

### Frontend Files:
- `front/src/services/api.js` - API service layer
- `front/src/components/RoomCategories.jsx` - Uses roomCategoryAPI
- `front/src/components/Rooms.jsx` - Uses roomAPI, roomCategoryAPI
- `front/src/components/Guests.jsx` - Uses guestAPI
- `front/src/components/Bookings.jsx` - Uses bookingAPI, roomAPI, guestAPI
- `front/src/components/Payments.jsx` - Uses paymentAPI, bookingAPI

### Backend Files:
- `hostelallocation/src/main/java/.../controller/*` - REST controllers
- `hostelallocation/src/main/java/.../service/*` - Business logic
- `hostelallocation/src/main/java/.../repository/*` - Data access
- `hostelallocation/src/main/java/.../model/*` - Entity models
- `hostelallocation/src/main/resources/application.properties` - Configuration







