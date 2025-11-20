import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../../App';

// Mock fetch
global.fetch = jest.fn();

describe('App - Integration Tests', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  it('completes full bug reporting flow', async () => {
    // Mock successful API responses
    const mockBug = {
      _id: '123',
      title: 'Integration Test Bug',
      description: 'This is an integration test',
      status: 'open',
      priority: 'medium',
      reporter: 'Test User',
      createdAt: new Date().toISOString()
    };

    fetch.mockImplementation((url) => {
      if (url.includes('/api/bugs') && !url.includes('/api/bugs/123')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({
            success: true,
            data: [mockBug],
            count: 1
          })
        });
      }

      if (url === 'http://localhost:5000/api/bugs') {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({
            success: true,
            data: mockBug,
            message: 'Bug created successfully'
          })
        });
      }

      return Promise.reject(new Error('Not found'));
    });

    render(<App />);

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText('Integration Test Bug')).toBeInTheDocument();
    });

    // Fill out the bug form
    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: 'New Integration Bug' }
    });

    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'Description for integration test' }
    });

    fireEvent.change(screen.getByLabelText(/reporter/i), {
      target: { value: 'Integration Tester' }
    });

    // Submit the form
    fireEvent.click(screen.getByText(/submit bug/i));

    // Verify the form was submitted
    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:5000/api/bugs',
        expect.objectContaining({
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        })
      );
    });
  });

  it('handles API errors gracefully', async () => {
    // Mock API failure
    fetch.mockRejectedValueOnce(new Error('Network error'));

    render(<App />);

    // Wait for error to appear
    await waitFor(() => {
      expect(screen.getByText(/error: network error/i)).toBeInTheDocument();
    });
  });

  it('handles empty bug list', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        success: true,
        data: [],
        count: 0
      })
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/no bugs reported yet/i)).toBeInTheDocument();
    });
  });
});