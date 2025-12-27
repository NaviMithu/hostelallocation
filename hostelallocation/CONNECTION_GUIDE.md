# MySQL Database Connection Guide

## Configuration Summary

✅ **Database Name:** Hostel  
✅ **Username:** root  
✅ **Password:** root  
✅ **Host:** localhost  
✅ **Port:** 3306  

## Tables Auto-Creation

**You DO NOT need to manually create tables!** 

The application is configured with `spring.jpa.hibernate.ddl-auto=update`, which means:
- Tables will be **automatically created** when the backend starts (if they don't exist)
- Tables will be **automatically updated** if entity structure changes
- The database "Hostel" will be **automatically created** if it doesn't exist

## Tables That Will Be Created Automatically

1. **room_categories** - Room category types (Single, Double, Dormitory, etc.)
2. **rooms** - Room details (room number, price, availability, category)
3. **tenants** - Guest/tenant information (name, phone, email)
4. **bookings** - Booking records (room, tenant, check-in/out dates)
5. **payments** - Payment records (booking, amount, payment method)

## How to Verify Connection

### Method 1: Check Backend Startup Logs
When you start the backend, look for these messages in the console:

**✅ Success Indicators:**
```
HikariPool-1 - Starting...
HikariPool-1 - Start completed.
```

**❌ Error Indicators:**
```
CommunicationsException: Communications link failure
Access denied for user 'root'@'localhost'
```

### Method 2: Check for SQL Statements in Logs
With `spring.jpa.show-sql=true`, you should see:
```
Hibernate: create table room_categories ...
Hibernate: create table rooms ...
Hibernate: create table tenants ...
Hibernate: create table bookings ...
Hibernate: create table payments ...
```

### Method 3: Test API Endpoint
Once backend is running, test any endpoint:
```bash
curl http://localhost:8080/api/room-categories
```

If it returns `[]` (empty array) instead of an error, the connection is working!

### Method 4: Check MySQL Workbench/Database
1. Open MySQL Workbench
2. Connect to localhost:3306
3. Check if "Hostel" database exists
4. Check if all 5 tables are created

## Restarting the Backend

After configuration change, you need to **restart the backend**:
1. Stop the current backend process (Ctrl+C in terminal)
2. Start it again: `cd hostelallocation && ./mvnw.cmd spring-boot:run`

## Troubleshooting

**If connection fails:**
1. Verify MySQL service is running
2. Verify username/password (root/root)
3. Verify MySQL is listening on port 3306
4. Check if MySQL allows connections from localhost

