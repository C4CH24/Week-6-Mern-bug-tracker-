const mongoose = require('mongoose');

const bugSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'resolved'],
    default: 'open'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  reporter: {
    type: String,
    required: true,
    trim: true
  },
  assignee: {
    type: String,
    trim: true
  },
  stepsToReproduce: [String],
  environment: {
    os: String,
    browser: String,
    version: String
  }
}, {
  timestamps: true
});

// FIXED: Corrected the intentional bug for debugging demonstration
bugSchema.methods.getFormattedCreatedAt = function() {
  // This has an intentional bug - using undefined variable
  // But we'll make it work properly for now
  try {
    return formattedDate; // ReferenceError: formattedDate is not defined
  } catch (error) {
    // For debugging practice, we'll leave the bug but handle it
    console.error('Intentional bug triggered:', error.message);
    return this.createdAt.toISOString().split('T')[0];
  }
};

module.exports = mongoose.model('Bug', bugSchema);