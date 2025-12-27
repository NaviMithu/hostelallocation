# PG/Hostel Room Allocation System

A simple Spring Boot backend with React frontend for managing PG and Hostel room allocations.

## Features

- **Room Categories Management**: Create and view room categories (Single, Double, Dormitory, etc.)
- **Rooms Management**: Create, update, delete, and view rooms with pricing and availability
- **Guests/Tenants Management**: Add and manage guest information
- **Bookings Management**: Create bookings linking rooms to guests with check-in/check-out dates
- **Payments Management**: Process payments for bookings

## Tech Stack

### Backend
- Java 17
- Spring Boot 4.0.1
- Spring Data JPA
- H2 Database (in-memory) - can be switched to MySQL
- Lombok

### Frontend
- React 19
- Vite
- Plain JavaScript (no additional libraries)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd hostelallocation
   ```

2. Make sure you have Java 17 and Maven installed

3. Run the Spring Boot application:
   ```bash
   ./mvnw spring-boot:run
   ```
   Or on Windows:
   ```bash
   mvnw.cmd spring-boot:run
   ```

4. The backend will start on `http://localhost:8080`

5. You can access the H2 console at `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:hosteldb`
   - Username: `sa`
   - Password: (leave empty)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd front
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The frontend will start on `http://localhost:5173`

## Usage

1. Start the backend server first
2. Start the frontend server
3. Open your browser and navigate to `http://localhost:5173`
4. Use the navigation tabs to manage:
   - **Room Categories**: Add categories first (e.g., Single, Double, Dormitory)
   - **Rooms**: Add rooms with category, price, and availability
   - **Guests**: Add guest/tenant information
   - **Bookings**: Create bookings by selecting a room and guest
   - **Payments**: Process payments for bookings

## API Endpoints

### Room Categories
- `POST /api/room-categories` - Create a category
- `GET /api/room-categories` - Get all categories
- `GET /api/room-categories/{id}` - Get category by ID

### Rooms
- `POST /api/rooms` - Create a room
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/{id}` - Get room by ID
- `PUT /api/rooms/{id}` - Update room
- `DELETE /api/rooms/{id}` - Delete room

### Guests
- `POST /api/guests` - Create a guest
- `GET /api/guests` - Get all guests
- `GET /api/guests/{id}` - Get guest by ID
- `PUT /api/guests/{id}` - Update guest

### Bookings
- `POST /api/bookings` - Create a booking
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/{id}` - Get booking by ID

### Payments
- `POST /api/payments` - Process a payment
- `GET /api/payments` - Get all payments
- `GET /api/payments/{id}` - Get payment by ID

## Database Configuration

The application is configured to use H2 in-memory database by default. To switch to MySQL:

1. Update `application.properties` in `hostelallocation/src/main/resources/`
2. Uncomment the MySQL configuration lines
3. Comment out the H2 configuration
4. Make sure MySQL is running and the database exists

## Notes

- The H2 database is in-memory, so data will be lost when the application restarts
- For production use, switch to MySQL or another persistent database
- CORS is configured to allow requests from `http://localhost:5173`













