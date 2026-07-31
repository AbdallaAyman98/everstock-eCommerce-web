package org.example.utilities;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardOpenOption;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.locks.ReentrantLock;

/**
 * Advanced Custom Logger with:
 * - ANSI colored console output
 * - Automatic caller class & method detection
 * - Configurable minimum log level
 * - Optional file logging (with daily rotation)
 * - Formatted messages (varargs)
 * - Thread name
 * - Thread-safe
 */
public class Logger {

    private static final DateTimeFormatter CONSOLE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss.SSS");
    private static final DateTimeFormatter FILE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss.SSS");
    private static final DateTimeFormatter FILE_NAME_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd");

    // ANSI Colors
    private static final String RESET = "\u001B[0m";
    private static final String BOLD = "\u001B[1m";
    private static final String GREEN = "\u001B[32m";
    private static final String YELLOW = "\u001B[33m";
    private static final String RED = "\u001B[31m";
    private static final String CYAN = "\u001B[36m";
    private static final String WHITE = "\u001B[37m";

    public enum Level {
        DEBUG(0, CYAN),
        INFO(1, GREEN),
        WARN(2, YELLOW),
        ERROR(3, RED);

        final int priority;
        final String color;

        Level(int priority, String color) {
            this.priority = priority;
            this.color = color;
        }
    }

    private static Level minLevel = Level.INFO;
    private static boolean fileLoggingEnabled = false;
    private static Path logFilePath;
    private static final ReentrantLock fileLock = new ReentrantLock();

    // ==================== Configuration Methods ====================

    public static void setMinLevel(Level level) {
        minLevel = level;
    }

    public static void enableFileLogging(String directory) {
        enableFileLogging(Paths.get(directory));
    }

    public static void enableFileLogging(Path directory) {
        try {
            Files.createDirectories(directory);
            String date = LocalDateTime.now().format(FILE_NAME_FORMATTER);
            logFilePath = directory.resolve("app-" + date + ".log");
            fileLoggingEnabled = true;
            info("Logger", "File logging enabled: " + logFilePath);
        } catch (IOException e) {
            System.err.println("Failed to create log directory: " + e.getMessage());
        }
    }

    // ==================== Logging Methods ====================

    public static void debug(String msg, Object... args) {
        log(Level.DEBUG, msg, args);
    }

    public static void info(String msg, Object... args) {
        log(Level.INFO, msg, args);
    }

    public static void warn(String msg, Object... args) {
        log(Level.WARN, msg, args);
    }

    public static void error(String msg, Object... args) {
        log(Level.ERROR, msg, args);
    }

    public static void error(String msg, Throwable throwable, Object... args) {
        log(Level.ERROR, msg, args);
        if (throwable != null) {
            System.err.println(RED + throwable + RESET);
            throwable.printStackTrace(System.err);
        }
    }

    private static void log(Level level, String msg, Object... args) {
        if (level.priority < minLevel.priority) {
            return;
        }

        String formattedMsg = args.length > 0 ? String.format(msg, args) : msg;
        String timestamp = LocalDateTime.now().format(CONSOLE_FORMATTER);
        CallerInfo caller = getCallerInfo();

        // Colored console output
        String coloredLevel = level.color + BOLD + level + RESET;
        String threadName = Thread.currentThread().getName();

        System.out.printf("%s [%s] [%s] [%s] %s%n",
                WHITE + timestamp + RESET,
                CYAN + threadName + RESET,
                caller.className,
                coloredLevel,
                formattedMsg);

        // File logging
        if (fileLoggingEnabled) {
            writeToFile(timestamp, threadName, caller, level, formattedMsg);
        }
    }

    private static void writeToFile(String timestamp, String threadName, CallerInfo caller, Level level, String msg) {
        fileLock.lock();
        try {
            String logLine = String.format("%s [%s] [%s.%s] [%s] %s%n",
                    timestamp,
                    threadName,
                    caller.className,
                    caller.methodName,
                    level,
                    msg);

            Files.write(logFilePath, logLine.getBytes(), StandardOpenOption.CREATE, StandardOpenOption.APPEND);
        } catch (IOException e) {
            System.err.println("Failed to write to log file: " + e.getMessage());
        } finally {
            fileLock.unlock();
        }
    }

    // ==================== Caller Detection ====================

    private static CallerInfo getCallerInfo() {
        StackTraceElement[] stack = Thread.currentThread().getStackTrace();
        for (int i = 1; i < stack.length; i++) {
            String className = stack[i].getClassName();
            if (!className.equals(Logger.class.getName()) &&
                    !className.startsWith("java.") &&
                    !className.startsWith("jdk.") &&
                    !className.startsWith("sun.")) {

                return new CallerInfo(
                        className.substring(className.lastIndexOf('.') + 1),
                        stack[i].getMethodName()
                );
            }
        }
        return new CallerInfo("Unknown", "unknown");
    }

    private static class CallerInfo {
        final String className;
        final String methodName;

        CallerInfo(String className, String methodName) {
            this.className = className;
            this.methodName = methodName;
        }
    }
}