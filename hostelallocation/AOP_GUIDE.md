# AOP (Aspect-Oriented Programming) Guide

## Overview

This project uses Spring AOP to handle cross-cutting concerns like logging, performance monitoring, and API request/response logging. AOP allows you to separate these concerns from your business logic.

## Dependencies

The following dependencies are included in `pom.xml`:

```xml
<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-aop</artifactId>
</dependency>
<dependency>
    <groupId>org.aspectj</groupId>
    <artifactId>aspectjweaver</artifactId>
</dependency>
<dependency>
    <groupId>com.fasterxml.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
</dependency>
```

## Configuration

AOP is enabled in `HostelallocationApplication.java`:

```java
@SpringBootApplication
@EnableAspectJAutoProxy
public class HostelallocationApplication {
    // ...
}
```

## Aspects Implemented

### 1. LoggingAspect
**Location:** `com.example.hostelallocation.aspect.LoggingAspect`

**Purpose:** Logs method entry and exit for all service layer methods.

**What it does:**
- Logs before method execution with method name and arguments
- Logs after method execution with method name

**Pointcut:** All methods in `com.example.hostelallocation.service.*`

**Example Output:**
```
INFO  - Entering method: RoomService.createRoom() with arguments: [Room(roomNumber=101, ...)]
INFO  - Exiting method: RoomService.createRoom()
```

---

### 2. PerformanceAspect
**Location:** `com.example.hostelallocation.aspect.PerformanceAspect`

**Purpose:** Monitors execution time for service and controller methods.

**What it does:**
- Measures execution time for all service methods
- Measures execution time for all controller methods (API endpoints)
- Logs a warning if a method takes longer than 1000ms (1 second)
- Logs errors with execution time if a method fails

**Pointcuts:**
- Service methods: `com.example.hostelallocation.service.*`
- Controller methods: `com.example.hostelallocation.controller.*`

**Example Output:**
```
INFO  - Service method RoomService.createRoom() executed in 45 ms
INFO  - API endpoint RoomController.createRoom() executed in 52 ms
WARN  - SLOW METHOD DETECTED: BookingService.createBooking() took 1250 ms
```

---

### 3. ApiLoggingAspect
**Location:** `com.example.hostelallocation.aspect.ApiLoggingAspect`

**Purpose:** Comprehensive logging for REST API requests and responses.

**What it does:**
- Logs HTTP method and URI
- Logs client IP address
- Logs request body (JSON)
- Logs response body (JSON, truncated if > 500 chars)
- Logs execution time
- Logs errors with details

**Pointcut:** All methods in `com.example.hostelallocation.controller.*`

**Example Output:**
```
INFO  - === API Request ===
INFO  - Method: POST /api/room-categories
INFO  - Client IP: 127.0.0.1
INFO  - Controller Method: createRoomCategory
INFO  - Request Body: {"categoryName":"Deluxe"}
INFO  - === API Response ===
INFO  - Status: SUCCESS
INFO  - Execution Time: 38 ms
INFO  - Response Body: {"categoryId":7,"categoryName":"Deluxe"}
INFO  - ===================
```

---

## How AOP Works

### Pointcuts
Pointcuts define **where** the aspect should be applied. They use AspectJ pointcut expressions:

- `execution(* com.example.hostelallocation.service.*.*(..))` - All methods in service package
- `execution(* com.example.hostelallocation.controller.*.*(..))` - All methods in controller package

### Advice Types

1. **@Before** - Executes before the method
2. **@After** - Executes after the method (success or failure)
3. **@Around** - Wraps the method execution (most powerful)
4. **@AfterReturning** - Executes after successful return
5. **@AfterThrowing** - Executes if method throws exception

### JoinPoint
Provides access to:
- Method signature
- Method arguments
- Target object
- Return value (in @AfterReturning)

### ProceedingJoinPoint
Used in @Around advice to:
- Proceed with method execution: `joinPoint.proceed()`
- Access all JoinPoint features
- Modify arguments or return value

---

## Testing AOP

### 1. Start the Application
```bash
mvnw spring-boot:run
```

### 2. Make API Calls
Use Postman or curl to make requests to your API endpoints.

### 3. Check Logs
You should see detailed logs in the console for:
- Method entry/exit (LoggingAspect)
- Execution times (PerformanceAspect)
- Request/response details (ApiLoggingAspect)

### Example Test:
```bash
# Create a room category
POST http://localhost:8080/api/room-categories
Body: {"categoryName": "TestCategory"}

# Check console logs - you should see:
# - LoggingAspect: Method entry/exit
# - PerformanceAspect: Execution time
# - ApiLoggingAspect: Full request/response details
```

---

## Customizing Aspects

### Adding a New Aspect

1. Create a new class in `com.example.hostelallocation.aspect` package
2. Annotate with `@Aspect` and `@Component`
3. Define pointcuts and advice methods

**Example - Transaction Logging Aspect:**
```java
@Aspect
@Component
public class TransactionAspect {
    private static final Logger logger = LoggerFactory.getLogger(TransactionAspect.class);

    @Pointcut("execution(* com.example.hostelallocation.service.*.create*(..))")
    public void createMethods() {}

    @AfterReturning(pointcut = "createMethods()", returning = "result")
    public void logCreation(JoinPoint joinPoint, Object result) {
        logger.info("Created new entity: {}", result);
    }
}
```

### Modifying Existing Aspects

You can modify the pointcuts to target specific methods:

```java
// Only log specific service methods
@Pointcut("execution(* com.example.hostelallocation.service.BookingService.*(..))")
public void bookingServiceMethods() {}

// Only log methods that start with "create"
@Pointcut("execution(* com.example.hostelallocation.service.*.create*(..))")
public void createMethods() {}
```

---

## Benefits of AOP

1. **Separation of Concerns** - Business logic stays clean
2. **Reusability** - One aspect applies to multiple methods
3. **Maintainability** - Change logging in one place
4. **Non-Invasive** - No need to modify existing code
5. **Performance Monitoring** - Easy to add performance tracking
6. **Debugging** - Comprehensive logging without cluttering code

---

## Common Use Cases

- **Logging** - Method entry/exit, parameters, return values
- **Performance Monitoring** - Execution time tracking
- **Security** - Authentication/authorization checks
- **Transaction Management** - Automatic transaction handling
- **Caching** - Method result caching
- **Validation** - Input validation
- **Error Handling** - Centralized exception handling

---

## Notes

- AOP uses **proxies** - Spring creates proxy objects to intercept method calls
- **CGLIB proxies** are used by default (no interface required)
- Aspects are applied at **runtime**, not compile time
- Order of aspect execution can be controlled with `@Order` annotation
- AOP works with Spring-managed beans only

---

## Troubleshooting

### Aspects Not Working?

1. **Check @EnableAspectJAutoProxy** - Must be in main application class
2. **Check @Component** - Aspects must be Spring components
3. **Check Pointcuts** - Verify pointcut expressions match your methods
4. **Check Dependencies** - Ensure spring-aop and aspectjweaver are included
5. **Check Logs** - Look for AOP-related errors in startup logs

### Performance Impact

- AOP adds minimal overhead (~1-5ms per method call)
- Use `@Around` carefully - it wraps the entire method execution
- Consider disabling aspects in production if needed (use profiles)

---

## References

- [Spring AOP Documentation](https://docs.spring.io/spring-framework/reference/core/aop.html)
- [AspectJ Pointcut Expressions](https://www.eclipse.org/aspectj/doc/released/progguide/quick.html)
- [Spring Boot AOP](https://docs.spring.io/spring-boot/reference/features/aop.html)

