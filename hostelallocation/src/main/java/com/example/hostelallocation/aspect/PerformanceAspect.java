package com.example.hostelallocation.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * Aspect for monitoring method execution time
 */
@Aspect
@Component
public class PerformanceAspect {

    private static final Logger logger = LoggerFactory.getLogger(PerformanceAspect.class);

    /**
     * Pointcut for all service methods
     */
    @Pointcut("execution(* com.example.hostelallocation.service.*.*(..))")
    public void serviceMethods() {}

    /**
     * Pointcut for all controller methods
     */
    @Pointcut("execution(* com.example.hostelallocation.controller.*.*(..))")
    public void controllerMethods() {}

    /**
     * Monitor execution time for service methods
     */
    @Around("serviceMethods()")
    public Object monitorServiceExecutionTime(ProceedingJoinPoint joinPoint) throws Throwable {
        long startTime = System.currentTimeMillis();
        
        try {
            Object result = joinPoint.proceed();
            long executionTime = System.currentTimeMillis() - startTime;
            
            String className = joinPoint.getTarget().getClass().getSimpleName();
            String methodName = joinPoint.getSignature().getName();
            
            logger.info("Service method {}.{}() executed in {} ms", className, methodName, executionTime);
            
            // Log warning if method takes too long
            if (executionTime > 1000) {
                logger.warn("SLOW METHOD DETECTED: {}.{}() took {} ms", className, methodName, executionTime);
            }
            
            return result;
        } catch (Throwable e) {
            long executionTime = System.currentTimeMillis() - startTime;
            String className = joinPoint.getTarget().getClass().getSimpleName();
            String methodName = joinPoint.getSignature().getName();
            
            logger.error("Service method {}.{}() failed after {} ms with error: {}", 
                    className, methodName, executionTime, e.getMessage());
            throw e;
        }
    }

    /**
     * Monitor execution time for controller methods (API endpoints)
     */
    @Around("controllerMethods()")
    public Object monitorControllerExecutionTime(ProceedingJoinPoint joinPoint) throws Throwable {
        long startTime = System.currentTimeMillis();
        
        try {
            Object result = joinPoint.proceed();
            long executionTime = System.currentTimeMillis() - startTime;
            
            String className = joinPoint.getTarget().getClass().getSimpleName();
            String methodName = joinPoint.getSignature().getName();
            
            logger.info("API endpoint {}.{}() executed in {} ms", className, methodName, executionTime);
            
            return result;
        } catch (Throwable e) {
            long executionTime = System.currentTimeMillis() - startTime;
            String className = joinPoint.getTarget().getClass().getSimpleName();
            String methodName = joinPoint.getSignature().getName();
            
            logger.error("API endpoint {}.{}() failed after {} ms with error: {}", 
                    className, methodName, executionTime, e.getMessage());
            throw e;
        }
    }
}

