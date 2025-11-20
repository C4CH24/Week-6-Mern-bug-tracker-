import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import BugForm from '../../components/BugForm';

describe('BugForm - Unit Tests', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('renders form with all fields', () => {
    render(<BugForm onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/priority/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/reporter/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/assignee/i)).toBeInTheDocument();
    expect(screen.getByText(/steps to reproduce/i)).toBeInTheDocument();
  });

  it('submits form with valid data', async () => {
    render(<BugForm onSubmit={mockOnSubmit} />);

    // Fill in required fields
    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: 'Test Bug Title' }
    });

    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'Test bug description' }
    });

    fireEvent.change(screen.getByLabelText(/reporter/i), {
      target: { value: 'Test User' }
    });

    // Submit form
    fireEvent.click(screen.getByText(/submit bug/i));

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith(expect.objectContaining({
        title: 'Test Bug Title',
        description: 'Test bug description',
        reporter: 'Test User'
      }));
    });
  });

  it('shows validation errors for empty required fields', async () => {
    render(<BugForm onSubmit={mockOnSubmit} />);

    // Submit form without filling required fields
    fireEvent.click(screen.getByText(/submit bug/i));

    await waitFor(() => {
      expect(screen.getByText(/title is required/i)).toBeInTheDocument();
      expect(screen.getByText(/description is required/i)).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('shows validation error for title too long', async () => {
    render(<BugForm onSubmit={mockOnSubmit} />);

    const titleInput = screen.getByLabelText(/title/i);
    fireEvent.change(titleInput, {
      target: { value: 'a'.repeat(101) }
    });

    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'Test description' }
    });

    fireEvent.change(screen.getByLabelText(/reporter/i), {
      target: { value: 'Test User' }
    });

    fireEvent.click(screen.getByText(/submit bug/i));

    await waitFor(() => {
      expect(screen.getByText(/title must be less than 100 characters/i)).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('adds and removes steps to reproduce', () => {
    render(<BugForm onSubmit={mockOnSubmit} />);

    // Initially one step
    expect(screen.getAllByPlaceholderText(/step/i)).toHaveLength(1);

    // Add a step
    fireEvent.click(screen.getByText(/add step/i));
    expect(screen.getAllByPlaceholderText(/step/i)).toHaveLength(2);

    // Remove a step (only show remove button when more than one step)
    const removeButtons = screen.getAllByText(/remove/i);
    fireEvent.click(removeButtons[0]);
    expect(screen.getAllByPlaceholderText(/step/i)).toHaveLength(1);
  });

  it('pre-fills form when initialData is provided', () => {
    const initialData = {
      title: 'Pre-filled Bug',
      description: 'Pre-filled description',
      status: 'in-progress',
      priority: 'high',
      reporter: 'Initial User',
      assignee: 'Assigned Developer'
    };

    render(<BugForm onSubmit={mockOnSubmit} initialData={initialData} />);

    expect(screen.getByLabelText(/title/i)).toHaveValue('Pre-filled Bug');
    expect(screen.getByLabelText(/description/i)).toHaveValue('Pre-filled description');
    expect(screen.getByLabelText(/status/i)).toHaveValue('in-progress');
    expect(screen.getByLabelText(/priority/i)).toHaveValue('high');
    expect(screen.getByLabelText(/reporter/i)).toHaveValue('Initial User');
    expect(screen.getByLabelText(/assignee/i)).toHaveValue('Assigned Developer');
  });

  // This test demonstrates the intentional bug in validation
  it('does not show reporter validation error (intentional bug)', async () => {
    render(<BugForm onSubmit={mockOnSubmit} />);

    // Fill only title and description, leave reporter empty
    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: 'Test Bug' }
    });

    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'Test description' }
    });

    // Leave reporter empty

    fireEvent.click(screen.getByText(/submit bug/i));

    await waitFor(() => {
      // This should show reporter error but doesn't due to intentional bug
      expect(screen.queryByText(/reporter is required/i)).not.toBeInTheDocument();
    });

    // The form still submits despite missing reporter (bug)
    expect(mockOnSubmit).toHaveBeenCalled();
  });
});