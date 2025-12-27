package com.example.hostelallocation.aspect;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

/**
 * Aspect for logging REST API requests and responses
 */
@Aspect
@Component
public class ApiLoggingAspect {

    private static final Logger logger = LoggerFactory.getLogger(ApiLoggingAspect.class);
    private final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Pointcut for all controller methods
     */
    @Pointcut("execution(* com.example.hostelallocation.controller.*.*(..))")
    public void controllerMethods() {}

    /**
     * Log API requests and responses
     */
    @Around("controllerMethods()")
    public Object logApiRequestResponse(ProceedingJoinPoint joinPoint) throws Throwable {
        HttpServletRequest request = ((ServletRequestAttributes) RequestContextHolder
                .currentRequestAttributes()).getRequest();

        String httpMethod = request.getMethod();
        String requestURI = request.getRequestURI();
        String clientIP = getClientIP(request);
        String methodName = joinPoint.getSignature().getName();
        Object[] args = joinPoint.getArgs();

        // Log request
        logger.info("=== API Request ===");
        logger.info("Method: {} {}", httpMethod, requestURI);
        logger.info("Client IP: {}", clientIP);
        logger.info("Controller Method: {}", methodName);
        
        // Log request body if present
        if (args != null && args.length > 0) {
            for (Object arg : args) {
                if (arg != null && !(arg instanceof HttpServletRequest)) {
                    try {
                        String jsonBody = objectMapper.writeValueAsString(arg);
                        logger.info("Request Body: {}", jsonBody);
                    } catch (Exception e) {
                        logger.debug("Could not serialize request body: {}", e.getMessage());
                    }
                }
            }
        }

        long startTime = System.currentTimeMillis();
        Object result = null;

        try {
            result = joinPoint.proceed();
            long executionTime = System.currentTimeMillis() - startTime;

            // Log successful response
            logger.info("=== API Response ===");
            logger.info("Status: SUCCESS");
            logger.info("Execution Time: {} ms", executionTime);
            
            if (result != null) {
                try {
                    String jsonResponse = objectMapper.writeValueAsString(result);
                    // Truncate very long responses for readability
                    if (jsonResponse.length() > 500) {
                        logger.info("Response Body: {}... (truncated)", jsonResponse.substring(0, 500));
                    } else {
                        logger.info("Response Body: {}", jsonResponse);
                    }
                } catch (Exception e) {
                    logger.debug("Could not serialize response: {}", e.getMessage());
                }
            }
            
            logger.info("===================");
            return result;

        } catch (Exception e) {
            long executionTime = System.currentTimeMillis() - startTime;
            
            // Log error response
            logger.error("=== API Error ===");
            logger.error("Status: ERROR");
            logger.error("Execution Time: {} ms", executionTime);
            logger.error("Error Type: {}", e.getClass().getSimpleName());
            logger.error("Error Message: {}", e.getMessage());
            logger.error("===================");
            
            throw e;
        }
    }

    /**
     * Get client IP address from request
     */
    private String getClientIP(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            return xForwardedFor.split(",")[0].trim();
        }
        
        String xRealIP = request.getHeader("X-Real-IP");
        if (xRealIP != null && !xRealIP.isEmpty()) {
            return xRealIP;
        }
        
        return request.getRemoteAddr();
    }
}

