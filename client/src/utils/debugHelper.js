// Client-side debugging helper
class DebugHelper {
  static logComponentLifecycle(componentName, phase, props = {}) {
    if (process.env.NODE_ENV === 'development') {
      console.group(`🔄 ${componentName} - ${phase}`);
      console.log('Props:', props);
      console.groupEnd();
    }
  }

  static logAPIcall(url, method, data = null) {
    if (process.env.NODE_ENV === 'development') {
      console.group(`🌐 API Call - ${method} ${url}`);
      console.log('Request data:', data);
      console.groupEnd();
    }
  }

  static logStateChange(componentName, prevState, nextState) {
    if (process.env.NODE_ENV === 'development') {
      console.group(`📝 ${componentName} - State Change`);
      console.log('Previous state:', prevState);
      console.log('Next state:', nextState);
      console.groupEnd();
    }
  }

  // Method to demonstrate Chrome DevTools debugging
  static inspectBugFormData(formData) {
    console.group('🐛 Bug Form Data Inspection');
    
    // Set breakpoint here for debugging in Chrome DevTools
    debugger;
    
    console.log('Form Data Structure:', formData);
    console.log('Title length:', formData.title?.length);
    console.log('Description length:', formData.description?.length);
    console.log('Steps to reproduce count:', formData.stepsToReproduce?.length);
    
    // Check for common issues
    const issues = [];
    if (!formData.title) issues.push('Missing title');
    if (!formData.description) issues.push('Missing description');
    if (formData.title && formData.title.length > 100) issues.push('Title too long');
    
    console.log('Validation issues:', issues);
    console.groupEnd();
    
    return issues;
  }
}

export default DebugHelper;