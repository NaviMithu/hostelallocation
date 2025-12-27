# Postman API Testing Guide - Hostel Allocation Backend

## Base URL
```
http://localhost:8080
```

## Prerequisites
1. Ensure MySQL is running on `localhost:3306`
2. Database name: `Hostel`
3. Username: `root`
4. Password: `root`
5. The database and tables will be created automatically when the backend starts

---

## API Endpoints

### 1. Room Categories API

#### 1.1 Create Room Category
- **Method:** `POST`
- **URL:** `http://localhost:8080/api/room-categories`
- **Headers:**
  ```
  Content-Type: application/json
  ```
- **Body (JSON):**
  ```json
  {
    "categoryName": "Single"
  }
  ```
- **Example Responses:**
  - **Success (201 Created):**
    ```json
    {
      "categoryId": 1,
      "categoryName": "Single"
    }
    ```
  - **Error (400 Bad Request):** If category name already exists

#### 1.2 Get All Room Categories
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/room-categories`
- **Response (200 OK):**
  ```json
  [
    {
      "categoryId": 1,
      "categoryName": "Single"
    },
    {
      "categoryId": 2,
      "categoryName": "Double"
    }
  ]
  ```

#### 1.3 Get Room Category by ID
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/room-categories/{id}`
- **Example:** `http://localhost:8080/api/room-categories/1`
- **Response (200 OK):**
  ```json
  {
    "categoryId": 1,
    "categoryName": "Single"
  }
  ```
- **Response (404 Not Found):** If category doesn't exist

#### 1.4 Delete Room Category
- **Method:** `DELETE`
- **URL:** `http://localhost:8080/api/room-categories/{id}`
- **Example:** `http://localhost:8080/api/room-categories/1`
- **Response (204 No Content):** On successful deletion
- **Response (400 Bad Request):** If category has associated rooms

---

### 2. Rooms API

#### 2.1 Create Room
- **Method:** `POST`
- **URL:** `http://localhost:8080/api/rooms`
- **Headers:**
  ```
  Content-Type: application/json
  ```
- **Body (JSON):**
  ```json
  {
    "roomNumber": "101",
    "pricePerNight": 1500.00,
    "available": true,
    "roomCategory": {
      "categoryId": 1
    }
  }
  ```
- **Note:** `categoryId` must reference an existing room category
- **Example Responses:**
  - **Success (201 Created):**
    ```json
    {
      "roomId": 1,
      "roomNumber": "101",
      "pricePerNight": 1500.00,
      "available": true,
      "roomCategory": {
        "categoryId": 1,
        "categoryName": "Single"
      }
    }
    ```

#### 2.2 Get All Rooms
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/rooms`
- **Response (200 OK):**
  ```json
  [
    {
      "roomId": 1,
      "roomNumber": "101",
      "pricePerNight": 1500.00,
      "available": true,
      "roomCategory": {
        "categoryId": 1,
        "categoryName": "Single"
      }
    }
  ]
  ```

#### 2.3 Get Room by ID
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/rooms/{id}`
- **Example:** `http://localhost:8080/api/rooms/1`
- **Response (200 OK):**
  ```json
  {
    "roomId": 1,
    "roomNumber": "101",
    "pricePerNight": 1500.00,
    "available": true,
    "roomCategory": {
      "categoryId": 1,
      "categoryName": "Single"
    }
  }
  ```

#### 2.4 Update Room
- **Method:** `PUT`
- **URL:** `http://localhost:8080/api/rooms/{id}`
- **Example:** `http://localhost:8080/api/rooms/1`
- **Headers:**
  ```
  Content-Type: application/json
  ```
- **Body (JSON):**
  ```json
  {
    "roomNumber": "101",
    "pricePerNight": 1800.00,
    "available": false,
    "roomCategory": {
      "categoryId": 1
    }
  }
  ```
- **Response (200 OK):** Returns updated room object

#### 2.5 Delete Room
- **Method:** `DELETE`
- **URL:** `http://localhost:8080/api/rooms/{id}`
- **Example:** `http://localhost:8080/api/rooms/1`
- **Response (204 No Content):** On successful deletion
- **Response (400 Bad Request):** If room has associated bookings

---

### 3. Guests/Tenants API

#### 3.1 Create Guest
- **Method:** `POST`
- **URL:** `http://localhost:8080/api/guests`
- **Headers:**
  ```
  Content-Type: application/json
  ```
- **Body (JSON):**
  ```json
  {
    "name": "John Doe",
    "phone": "9876543210",
    "email": "john.doe@example.com"
  }
  ```
- **Example Responses:**
  - **Success (201 Created):**
    ```json
    {
      "tenantId": 1,
      "name": "John Doe",
      "phone": "9876543210",
      "email": "john.doe@example.com"
    }
    ```
  - **Error (400 Bad Request):** If phone number already exists

#### 3.2 Get All Guests
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/guests`
- **Response (200 OK):**
  ```json
  [
    {
      "tenantId": 1,
      "name": "John Doe",
      "phone": "9876543210",
      "email": "john.doe@example.com"
    }
  ]
  ```

#### 3.3 Get Guest by ID
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/guests/{id}`
- **Example:** `http://localhost:8080/api/guests/1`
- **Response (200 OK):**
  ```json
  {
    "tenantId": 1,
    "name": "John Doe",
    "phone": "9876543210",
    "email": "john.doe@example.com"
  }
  ```

#### 3.4 Update Guest
- **Method:** `PUT`
- **URL:** `http://localhost:8080/api/guests/{id}`
- **Example:** `http://localhost:8080/api/guests/1`
- **Headers:**
  ```
  Content-Type: application/json
  ```
- **Body (JSON):**
  ```json
  {
    "name": "John Smith",
    "phone": "9876543210",
    "email": "john.smith@example.com"
  }
  ```
- **Response (200 OK):** Returns updated guest object

#### 3.5 Delete Guest
- **Method:** `DELETE`
- **URL:** `http://localhost:8080/api/guests/{id}`
- **Example:** `http://localhost:8080/api/guests/1`
- **Response (204 No Content):** On successful deletion
- **Response (400 Bad Request):** If guest has associated bookings

---

### 4. Bookings API

#### 4.1 Create Booking
- **Method:** `POST`
- **URL:** `http://localhost:8080/api/bookings`
- **Headers:**
  ```
  Content-Type: application/json
  ```
- **Body (JSON):**
  ```json
  {
    "room": {
      "roomId": 1
    },
    "tenant": {
      "tenantId": 1
    },
    "checkInDate": "2024-01-15",
    "checkOutDate": "2024-01-20"
  }
  ```
- **Note:** Both `roomId` and `tenantId` must reference existing records
- **Example Responses:**
  - **Success (201 Created):**
    ```json
    {
      "bookingId": 1,
      "room": {
        "roomId": 1,
        "roomNumber": "101",
        "pricePerNight": 1500.00,
        "available": true,
        "roomCategory": {
          "categoryId": 1,
          "categoryName": "Single"
        }
      },
      "tenant": {
        "tenantId": 1,
        "name": "John Doe",
        "phone": "9876543210",
        "email": "john.doe@example.com"
      },
      "checkInDate": "2024-01-15",
      "checkOutDate": "2024-01-20"
    }
    ```

#### 4.2 Get All Bookings
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/bookings`
- **Response (200 OK):**
  ```json
  [
    {
      "bookingId": 1,
      "room": {
        "roomId": 1,
        "roomNumber": "101",
        "pricePerNight": 1500.00,
        "available": true,
        "roomCategory": {
          "categoryId": 1,
          "categoryName": "Single"
        }
      },
      "tenant": {
        "tenantId": 1,
        "name": "John Doe",
        "phone": "9876543210",
        "email": "john.doe@example.com"
      },
      "checkInDate": "2024-01-15",
      "checkOutDate": "2024-01-20"
    }
  ]
  ```

#### 4.3 Get Booking by ID
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/bookings/{id}`
- **Example:** `http://localhost:8080/api/bookings/1`
- **Response (200 OK):** Returns booking object with full details
- **Response (404 Not Found):** If booking doesn't exist

#### 4.4 Delete Booking
- **Method:** `DELETE`
- **URL:** `http://localhost:8080/api/bookings/{id}`
- **Example:** `http://localhost:8080/api/bookings/1`
- **Response (204 No Content):** On successful deletion
- **Response (400 Bad Request):** If booking has associated payments

---

### 5. Payments API

#### 5.1 Create Payment
- **Method:** `POST`
- **URL:** `http://localhost:8080/api/payments`
- **Headers:**
  ```
  Content-Type: application/json
  ```
- **Body (JSON):**
  ```json
  {
    "booking": {
      "bookingId": 1
    },
    "amount": 7500.00,
    "paymentMethod": "Credit Card"
  }
  ```
- **Note:** `bookingId` must reference an existing booking
- **Payment Methods:** Can be "Credit Card", "Debit Card", "Cash", "UPI", "Bank Transfer", etc.
- **Example Responses:**
  - **Success (201 Created):**
    ```json
    {
      "paymentId": 1,
      "booking": {
        "bookingId": 1,
        "room": {
          "roomId": 1,
          "roomNumber": "101",
          "pricePerNight": 1500.00,
          "available": true,
          "roomCategory": {
            "categoryId": 1,
            "categoryName": "Single"
          }
        },
        "tenant": {
          "tenantId": 1,
          "name": "John Doe",
          "phone": "9876543210",
          "email": "john.doe@example.com"
        },
        "checkInDate": "2024-01-15",
        "checkOutDate": "2024-01-20"
      },
      "amount": 7500.00,
      "paymentMethod": "Credit Card"
    }
    ```

#### 5.2 Get All Payments
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/payments`
- **Response (200 OK):**
  ```json
  [
    {
      "paymentId": 1,
      "booking": {
        "bookingId": 1,
        "room": {
          "roomId": 1,
          "roomNumber": "101",
          "pricePerNight": 1500.00,
          "available": true,
          "roomCategory": {
            "categoryId": 1,
            "categoryName": "Single"
          }
        },
        "tenant": {
          "tenantId": 1,
          "name": "John Doe",
          "phone": "9876543210",
          "email": "john.doe@example.com"
        },
        "checkInDate": "2024-01-15",
        "checkOutDate": "2024-01-20"
      },
      "amount": 7500.00,
      "paymentMethod": "Credit Card"
    }
  ]
  ```

#### 5.3 Get Payment by ID
- **Method:** `GET`
- **URL:** `http://localhost:8080/api/payments/{id}`
- **Example:** `http://localhost:8080/api/payments/1`
- **Response (200 OK):** Returns payment object with full booking details
- **Response (404 Not Found):** If payment doesn't exist

#### 5.4 Delete Payment
- **Method:** `DELETE`
- **URL:** `http://localhost:8080/api/payments/{id}`
- **Example:** `http://localhost:8080/api/payments/1`
- **Response (204 No Content):** On successful deletion

---

## Testing Workflow (Recommended Order)

### Step 1: Create Room Categories
1. Create "Single" category
2. Create "Double" category
3. Create "Dormitory" category

### Step 2: Create Rooms
1. Create rooms with different categories
2. Note the `roomId` values returned

### Step 3: Create Guests
1. Create guest records
2. Note the `tenantId` values returned

### Step 4: Create Bookings
1. Create bookings linking rooms to guests
2. Note the `bookingId` values returned

### Step 5: Create Payments
1. Create payments for bookings
2. Use the `bookingId` from Step 4

---

## Sample Test Data

### Room Categories
```json
{"categoryName": "Single"}
{"categoryName": "Double"}
{"categoryName": "Dormitory"}
{"categoryName": "Deluxe"}
```

### Rooms
```json
{
  "roomNumber": "101",
  "pricePerNight": 1500.00,
  "available": true,
  "roomCategory": {"categoryId": 1}
}
{
  "roomNumber": "102",
  "pricePerNight": 2000.00,
  "available": true,
  "roomCategory": {"categoryId": 2}
}
```

### Guests
```json
{
  "name": "John Doe",
  "phone": "9876543210",
  "email": "john.doe@example.com"
}
{
  "name": "Jane Smith",
  "phone": "9876543211",
  "email": "jane.smith@example.com"
}
```

### Bookings
```json
{
  "room": {"roomId": 1},
  "tenant": {"tenantId": 1},
  "checkInDate": "2024-01-15",
  "checkOutDate": "2024-01-20"
}
```

### Payments
```json
{
  "booking": {"bookingId": 1},
  "amount": 7500.00,
  "paymentMethod": "Credit Card"
}
{
  "booking": {"bookingId": 1},
  "amount": 5000.00,
  "paymentMethod": "UPI"
}
```

---

## Common HTTP Status Codes

- **200 OK:** Request successful
- **201 Created:** Resource created successfully
- **204 No Content:** Deletion successful
- **400 Bad Request:** Invalid input or business rule violation
- **404 Not Found:** Resource not found
- **500 Internal Server Error:** Server error

---

## Postman Collection Setup

### Import as Collection
1. Open Postman
2. Click "Import" button
3. Create a new collection named "Hostel Allocation API"
4. Add all endpoints as requests
5. Set base URL as environment variable: `{{baseUrl}}` = `http://localhost:8080`

### Environment Variables
Create a Postman environment with:
- `baseUrl`: `http://localhost:8080`

Then use `{{baseUrl}}/api/rooms` instead of hardcoding the URL.

---

## Troubleshooting

### Connection Issues
- Ensure backend is running on port 8080
- Check MySQL is running and accessible
- Verify database credentials in `application.properties`

### Validation Errors
- Ensure all required fields are provided
- Check that foreign key references (categoryId, roomId, tenantId, bookingId) exist
- Verify unique constraints (roomNumber, phone) are not violated

### Date Format
- Use format: `YYYY-MM-DD` (e.g., "2024-01-15")

---

## Notes

1. **Cascade Deletion:** 
   - Cannot delete room category if it has rooms
   - Cannot delete room if it has bookings
   - Cannot delete guest if they have bookings
   - Cannot delete booking if it has payments

2. **Unique Constraints:**
   - Room numbers must be unique
   - Guest phone numbers must be unique
   - Category names must be unique

3. **Automatic ID Generation:**
   - All IDs are auto-generated, don't include them in POST requests
   - Include IDs in PUT requests to update existing records

