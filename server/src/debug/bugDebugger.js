// Debugging utility for bug tracking
class BugDebugger {
  constructor() {
    this.logs = [];
    this.enabled = process.env.NODE_ENV !== 'production';
  }

  log(level, message, data = null) {
    if (!this.enabled) return;

    const logEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      data: data ? this.sanitizeData(data) : null
    };

    this.logs.push(logEntry);
    
    // Also output to console in development
    if (process.env.NODE_ENV === 'development') {
      const consoleMethod = console[level] || console.log;
      consoleMethod(`[${level.toUpperCase()}] ${message}`, data || '');
    }
  }

  sanitizeData(data) {
    // Remove sensitive information before logging
    const sanitized = { ...data };
    
    if (sanitized.password) {
      sanitized.password = '***REDACTED***';
    }
    
    if (sanitized.token) {
      sanitized.token = '***REDACTED***';
    }

    return sanitized;
  }

  // Method to demonstrate debugging with breakpoints
  analyzeBugData(bugData) {
    console.log('🔍 Analyzing bug data:', bugData);
    
    // Set breakpoint here for debugging
    debugger;
    
    const issues = [];
    
    if (!bugData.title) {
      issues.push('Missing title');
    }
    
    if (!bugData.description) {
      issues.push('Missing description');
    }
    
    console.log('📋 Found issues:', issues);
    return issues;
  }

  getLogs() {
    return this.logs;
  }

  clearLogs() {
    this.logs = [];
  }
}

// Singleton instance
const bugDebugger = new BugDebugger();

module.exports = bugDebugger;