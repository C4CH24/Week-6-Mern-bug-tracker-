const Bug = require('../../src/models/Bug');
const { validateBugData } = require('../../src/controllers/bugController');

// Mock the Bug model
jest.mock('../../src/models/Bug');

describe('Bug Controller - Unit Tests', () => {
  describe('validateBugData', () => {
    it('should return no errors for valid data', () => {
      const validData = {
        title: 'Test Bug',
        description: 'Test description',
        status: 'open',
        priority: 'medium'
      };

      const errors = validateBugData(validData);
      expect(errors).toHaveLength(0);
    });

    it('should return error for missing title', () => {
      const invalidData = {
        description: 'Test description',
        status: 'open'
      };

      const errors = validateBugData(invalidData);
      expect(errors).toContain('Title is required');
    });

    it('should return error for title too long', () => {
      const invalidData = {
        title: 'a'.repeat(101),
        description: 'Test description'
      };

      const errors = validateBugData(invalidData);
      expect(errors).toContain('Title cannot exceed 100 characters');
    });

    it('should return error for missing description', () => {
      const invalidData = {
        title: 'Test Bug',
        status: 'open'
      };

      const errors = validateBugData(invalidData);
      expect(errors).toContain('Description is required');
    });

    it('should return error for invalid status', () => {
      const invalidData = {
        title: 'Test Bug',
        description: 'Test description',
        status: 'invalid-status'
      };

      const errors = validateBugData(invalidData);
      expect(errors).toContain('Invalid status');
    });

    // This test demonstrates the intentional bug
    it('should accept resolved status (intentional bug)', () => {
      const dataWithResolved = {
        title: 'Test Bug',
        description: 'Test description',
        status: 'resolved' // This should be invalid but our function has a bug
      };

      const errors = validateBugData(dataWithResolved);
      // This will fail because of our intentional bug
      expect(errors).toHaveLength(0);
    });
  });
});