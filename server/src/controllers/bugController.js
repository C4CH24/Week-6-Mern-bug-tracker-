const Bug = require('../models/Bug');

// Fixed validation helper function
const validateBugData = (data) => {
  const errors = [];
  
  if (!data.title || data.title.trim().length === 0) {
    errors.push('Title is required');
  }
  
  if (data.title && data.title.length > 100) {
    errors.push('Title cannot exceed 100 characters');
  }
  
  if (!data.description || data.description.trim().length === 0) {
    errors.push('Description is required');
  }
  
  // FIXED: Correct status validation
  if (data.status && !['open', 'in-progress', 'resolved'].includes(data.status)) {
    errors.push('Invalid status');
  }
  
  // FIXED: Add reporter validation
  if (!data.reporter || data.reporter.trim().length === 0) {
    errors.push('Reporter is required');
  }
  
  return errors;
};

// Get all bugs
exports.getAllBugs = async (req, res, next) => {
  try {
    const bugs = await Bug.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: bugs,
      count: bugs.length
    });
  } catch (error) {
    next(error);
  }
};

// Get single bug
exports.getBug = async (req, res, next) => {
  try {
    const bug = await Bug.findById(req.params.id);
    
    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Bug not found'
      });
    }
    
    res.json({
      success: true,
      data: bug
    });
  } catch (error) {
    next(error);
  }
};

// Create new bug
exports.createBug = async (req, res, next) => {
  try {
    console.log('Creating bug with data:', req.body);
    
    const validationErrors = validateBugData(req.body);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    const bug = await Bug.create(req.body);
    
    res.status(201).json({
      success: true,
      data: bug,
      message: 'Bug created successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Update bug
exports.updateBug = async (req, res, next) => {
  try {
    const validationErrors = validateBugData(req.body);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    const bug = await Bug.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Bug not found'
      });
    }
    
    res.json({
      success: true,
      data: bug,
      message: 'Bug updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Delete bug
exports.deleteBug = async (req, res, next) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);
    
    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Bug not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Bug deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};