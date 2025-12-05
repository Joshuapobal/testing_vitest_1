// Updated App.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'

describe('App Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the app with correct title and description', () => {
    render(<App />)
    
    expect(screen.getByText('Welcome To My TodoList App')).toBeInTheDocument()
    expect(screen.getByText('Stay organized and boost your productivity')).toBeInTheDocument()
  })

  it('shows empty state when no tasks are added', () => {
    render(<App />)
    
    // Use more specific selectors since there are multiple elements with "0"
    const totalTasksElement = screen.getByText('Total Tasks').parentElement
    expect(totalTasksElement).toBeInTheDocument()
    expect(totalTasksElement).toHaveTextContent('0')
    
    expect(screen.queryByText('Completed Tasks')).not.toBeInTheDocument()
  })

  it('adds a new todo task', async () => {
    render(<App />)
    
    const input = screen.getByPlaceholderText('What needs to be done?')
    const addButton = screen.getByText('Add task')
    
    // Enter todo text
    fireEvent.change(input, { target: { value: 'Test todo item' } })
    
    // Click add button
    fireEvent.click(addButton)
    
    // Check if todo appears
    await waitFor(() => {
      expect(screen.getByText('Test todo item')).toBeInTheDocument()
    })
    
    // Check if stats update - use more specific selector
    const pendingElement = screen.getByText('Pending').previousElementSibling
    expect(pendingElement).toHaveTextContent('1')
  })

  it('marks a todo as complete', async () => {
    render(<App />)
    
    // Add a todo
    const input = screen.getByPlaceholderText('What needs to be done?')
    fireEvent.change(input, { target: { value: 'Todo to complete' } })
    fireEvent.click(screen.getByText('Add task'))
    
    // Find and click the complete button - it says "Mark Complete" not "Edit"
    await waitFor(() => {
      const completeButton = screen.getByText('Mark Complete')
      fireEvent.click(completeButton)
    })
    
    // Check if Completed Tasks sidebar appears
    await waitFor(() => {
      expect(screen.getByText('Completed Tasks')).toBeInTheDocument()
      expect(screen.getByText('Todo to complete')).toBeInTheDocument()
    })
    
    // Check if stats update - use specific selector
    const completedElement = screen.getByText('Completed').previousElementSibling
    expect(completedElement).toHaveTextContent('1')
  })

  it('deletes a todo task', async () => {
    render(<App />)
    
    // Add a todo
    const input = screen.getByPlaceholderText('What needs to be done?')
    fireEvent.change(input, { target: { value: 'Todo to delete' } })
    fireEvent.click(screen.getByText('Add task'))
    
    // Verify todo exists
    await waitFor(() => {
      expect(screen.getByText('Todo to delete')).toBeInTheDocument()
    })
    
    // Click delete button - the button says "Delete" not "Edit"
    const deleteButton = screen.getByText('Delete')
    fireEvent.click(deleteButton)
    
    // Verify todo is removed
    await waitFor(() => {
      expect(screen.queryByText('Todo to delete')).not.toBeInTheDocument()
    })
    
    // Check if stats reset to 0 - use specific selector
    const totalTasksElement = screen.getByText('Total Tasks').previousElementSibling
    expect(totalTasksElement).toHaveTextContent('0')
  })

  it('updates a todo task', async () => {
    // Mock window.prompt
    const mockPrompt = vi.spyOn(window, 'prompt')
    mockPrompt.mockImplementation(() => 'Updated todo text')
    
    render(<App />)
    
    // Add a todo
    const input = screen.getByPlaceholderText('What needs to be done?')
    fireEvent.change(input, { target: { value: 'Original todo' } })
    fireEvent.click(screen.getByText('Add task'))
    
    // Click update button (not edit) - your component has "Update" button
    await waitFor(() => {
      const updateButton = screen.getByText('Update')
      fireEvent.click(updateButton)
    })
    
    // Check if todo was updated
    await waitFor(() => {
      expect(screen.getByText('Updated todo text')).toBeInTheDocument()
      expect(screen.queryByText('Original todo')).not.toBeInTheDocument()
    })
    
    mockPrompt.mockRestore()
  })

  it('hides completed tasks sidebar when no completed tasks', () => {
    render(<App />)
    
    // Initially no completed tasks
    expect(screen.queryByText('Completed Tasks')).not.toBeInTheDocument()
    
    // Add a task but don't complete it
    const input = screen.getByPlaceholderText('What needs to be done?')
    fireEvent.change(input, { target: { value: 'Pending task' } })
    fireEvent.click(screen.getByText('Add task'))
    
    // Still no completed tasks sidebar
    expect(screen.queryByText('Completed Tasks')).not.toBeInTheDocument()
  })

  it('shows completion percentage when tasks exist', async () => {
    render(<App />)
    
    // Add two tasks
    const input = screen.getByPlaceholderText('What needs to be done?')
    
    // Add first task
    fireEvent.change(input, { target: { value: 'Task 1' } })
    fireEvent.click(screen.getByText('Add task'))
    
    // Add second task
    await waitFor(() => {
      fireEvent.change(input, { target: { value: 'Task 2' } })
      fireEvent.click(screen.getByText('Add task'))
    })
    
    // Complete one task
    await waitFor(() => {
      const completeButtons = screen.getAllByText('Mark Complete')
      fireEvent.click(completeButtons[0])
    })
    
    // Check for percentage display
    await waitFor(() => {
      expect(screen.getByText(/% Completed/)).toBeInTheDocument()
    })
  })

  it('handles empty todo submission', async () => {
    // Mock alert
    const mockAlert = vi.spyOn(window, 'alert')
    mockAlert.mockImplementation(() => {})
    
    render(<App />)
    
    // Try to add empty todo - button should be disabled
    const addButton = screen.getByText('Add task')
    
    // Button is disabled, so it won't call handleAddTodo
    // The alert only shows if button is clicked when disabled
    // Actually, your component has disabled attribute, so click won't fire
    // Let's test the actual flow
    
    // First enable the button by entering text
    const input = screen.getByPlaceholderText('What needs to be done?')
    fireEvent.change(input, { target: { value: '   ' } }) // Whitespace only
    
    // Now button should be enabled (it only checks for empty string, not trim)
    // Actually click to trigger alert
    fireEvent.click(addButton)
    
    // Alert should be called
    expect(mockAlert).toHaveBeenCalledWith('Please add todo first and submit')
    
    mockAlert.mockRestore()
  })

  it('disables add button when input is empty', () => {
    render(<App />)
    
    const addButton = screen.getByText('Add task')
    expect(addButton).toBeDisabled()
    
    // Enable when input has value
    const input = screen.getByPlaceholderText('What needs to be done?')
    fireEvent.change(input, { target: { value: 'Test' } })
    
    expect(addButton).not.toBeDisabled()
  })

  it('adds todo on Enter key press', async () => {
    render(<App />)
    
    const input = screen.getByPlaceholderText('What needs to be done?')
    
    // Type and press Enter
    fireEvent.change(input, { target: { value: 'Todo with Enter' } })
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })
    
    await waitFor(() => {
      expect(screen.getByText('Todo with Enter')).toBeInTheDocument()
    })
  })
})