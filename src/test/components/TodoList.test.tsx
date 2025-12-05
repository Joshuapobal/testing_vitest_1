// Updated TodoList.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import TodoList from '../../components/TodoList'
import type { TodoType } from '../../types/Todo'

const mockTodos: TodoType[] = [
  {
    id: '1',
    task: 'Test Todo 1',
    isCompleted: false,
    isCreatedAt: '2024-01-01 10:00:00'
  },
  {
    id: '2',
    task: 'Test Todo 2',
    isCompleted: true,
    isCreatedAt: '2024-01-01 11:00:00'
  },
  {
    id: '3',
    task: 'Test Todo 3',
    isCompleted: false,
    isCreatedAt: '2024-01-01 12:00:00'
  }
]

describe('TodoList Component', () => {
  const mockProps = {
    todos: mockTodos,
    onAddTodo: vi.fn(),
    onUpdateTodo: vi.fn(),
    onDeleteTodo: vi.fn(),
    onToggleComplete: vi.fn()
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders todo list with correct header', () => {
    render(<TodoList {...mockProps} />)
    
    expect(screen.getByText('Your Tasks')).toBeInTheDocument()
  })

  it('shows pending count badge when there are pending todos', () => {
    render(<TodoList {...mockProps} />)
    
    expect(screen.getByText('2 pending')).toBeInTheDocument()
  })

  it('does not show pending count badge when no pending todos', () => {
    const allCompletedTodos: TodoType[] = [
      {
        id: '1',
        task: 'Completed Todo 1',
        isCompleted: true,
        isCreatedAt: '2024-01-01 10:00:00'
      },
      {
        id: '2',
        task: 'Completed Todo 2',
        isCompleted: true,
        isCreatedAt: '2024-01-01 11:00:00'
      }
    ]
    
    render(<TodoList {...mockProps} todos={allCompletedTodos} />)
    
    expect(screen.getByText('Your Tasks')).toBeInTheDocument()
    expect(screen.queryByText('pending')).not.toBeInTheDocument()
  })

  it('shows only pending todos in the list', () => {
    render(<TodoList {...mockProps} />)
    
    // Should show pending todos
    expect(screen.getByText('Test Todo 1')).toBeInTheDocument()
    expect(screen.getByText('Test Todo 3')).toBeInTheDocument()
    
    // Should NOT show completed todos
    expect(screen.queryByText('Test Todo 2')).not.toBeInTheDocument()
  })

  it('shows empty state message when there are no pending todos', () => {
    const allCompletedTodos: TodoType[] = [
      {
        id: '1',
        task: 'Completed Todo 1',
        isCompleted: true,
        isCreatedAt: '2024-01-01 10:00:00'
      }
    ]
    
    render(<TodoList {...mockProps} todos={allCompletedTodos} />)
    
    expect(screen.getByText('No pending tasks')).toBeInTheDocument()
    expect(screen.getByText('Add a new task above or check your completed tasks')).toBeInTheDocument()
    
    // Don't check for SVG by role, check if the container exists
    const svgContainer = screen.getByText('No pending tasks').closest('.text-center')
    expect(svgContainer).toBeInTheDocument()
  })

  it('renders Todo components for each pending todo', () => {
    render(<TodoList {...mockProps} />)
    
    // Should render 2 Todo components (for the 2 pending todos)
    // Your Todo component shows task text directly
    const todoElements = screen.getAllByText(/Test Todo/)
    expect(todoElements).toHaveLength(2) // Only shows pending todos
    
    // Check that created dates are displayed
    expect(screen.getAllByText(/Created:/)).toHaveLength(2)
  })

  it('calls onAddTodo with correct value when add button is clicked', () => {
    render(<TodoList {...mockProps} />)
    
    const input = screen.getByPlaceholderText('What needs to be done?')
    const addButton = screen.getByText('Add task')
    
    // Enter todo text and enable button
    fireEvent.change(input, { target: { value: 'New Todo Item' } })
    
    // Click add button
    fireEvent.click(addButton)
    
    expect(mockProps.onAddTodo).toHaveBeenCalledWith('New Todo Item')
    expect(mockProps.onAddTodo).toHaveBeenCalledTimes(1)
  })

  it('clears input after adding a todo', () => {
    render(<TodoList {...mockProps} />)
    
    const input = screen.getByPlaceholderText('What needs to be done?') as HTMLInputElement
    const addButton = screen.getByText('Add task')
    
    // Enter text and add
    fireEvent.change(input, { target: { value: 'New Todo' } })
    fireEvent.click(addButton)
    
    // Input should be cleared
    expect(input.value).toBe('')
  })

  it('calls onAddTodo when Enter key is pressed', () => {
    render(<TodoList {...mockProps} />)
    
    const input = screen.getByPlaceholderText('What needs to be done?')
    
    // Enter text and press Enter
    fireEvent.change(input, { target: { value: 'Todo with Enter' } })
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })
    
    expect(mockProps.onAddTodo).toHaveBeenCalledWith('Todo with Enter')
  })

  it('does not call onAddTodo when other keys are pressed', () => {
    render(<TodoList {...mockProps} />)
    
    const input = screen.getByPlaceholderText('What needs to be done?')
    
    // Enter text and press other key
    fireEvent.change(input, { target: { value: 'Some Todo' } })
    fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' })
    
    expect(mockProps.onAddTodo).not.toHaveBeenCalled()
  })

  it('shows alert when trying to add empty todo after whitespace is entered', () => {
    // Mock window.alert
    const mockAlert = vi.spyOn(window, 'alert')
    mockAlert.mockImplementation(() => {})
    
    render(<TodoList {...mockProps} />)
    
    const input = screen.getByPlaceholderText('What needs to be done?')
    const addButton = screen.getByText('Add task')
    
    // Enter whitespace only - button will be enabled
    fireEvent.change(input, { target: { value: '   ' } })
    
    // Button should be enabled now
    expect(addButton).not.toBeDisabled()
    
    // Click button (should show alert)
    fireEvent.click(addButton)
    
    // The alert should be called from handleAddTodo
    // Actually, onAddTodo won't be called because alert will show first
    expect(mockAlert).toHaveBeenCalledWith('Please add todo first and submit')
    expect(mockProps.onAddTodo).not.toHaveBeenCalled()
    
    mockAlert.mockRestore()
  })

  it('disables add button when input is empty', () => {
    render(<TodoList {...mockProps} />)
    
    const addButton = screen.getByText('Add task')
    const input = screen.getByPlaceholderText('What needs to be done?')
    
    // Initially empty
    expect(addButton).toBeDisabled()
    expect(addButton).toHaveClass('bg-gray-300')
    expect(addButton).toHaveClass('cursor-not-allowed')
    
    // Enter some text
    fireEvent.change(input, { target: { value: 'Some todo' } })
    
    // Button should be enabled
    expect(addButton).not.toBeDisabled()
    expect(addButton).toHaveClass('bg-gray-900')
    expect(addButton).not.toHaveClass('cursor-not-allowed')
    
    // Clear input
    fireEvent.change(input, { target: { value: '' } })
    
    // Button should be disabled again
    expect(addButton).toBeDisabled()
    expect(addButton).toHaveClass('bg-gray-300')
  })

  it('enables add button when input has text (even with whitespace)', () => {
    render(<TodoList {...mockProps} />)
    
    const addButton = screen.getByText('Add task')
    const input = screen.getByPlaceholderText('What needs to be done?')
    
    // Enter text with leading/trailing whitespace
    fireEvent.change(input, { target: { value: '  Todo with spaces  ' } })
    
    // Button should be enabled (trim check happens in handleAddTodo)
    expect(addButton).not.toBeDisabled()
  })

  // Remove or modify tests that are checking for "Edit" button
  // Your Todo component has "Update" button, not "Edit"
  it('shows Update button in Todo components', () => {
    render(<TodoList {...mockProps} />)
    
    // Your Todo component has "Update" buttons
    const updateButtons = screen.getAllByText('Update')
    expect(updateButtons).toHaveLength(2) // One for each pending todo
  })

  it('shows Delete button in Todo components', () => {
    render(<TodoList {...mockProps} />)
    
    const deleteButtons = screen.getAllByText('Delete')
    expect(deleteButtons).toHaveLength(2)
  })

  it('shows Mark Complete button in Todo components', () => {
    render(<TodoList {...mockProps} />)
    
    const completeButtons = screen.getAllByText('Mark Complete')
    expect(completeButtons).toHaveLength(2)
  })

  it('filters todos correctly based on completion status', () => {
    render(<TodoList {...mockProps} />)
    
    // Should only show 2 pending todos out of 3 total
    const todoElements = screen.getAllByText(/Test Todo/)
    expect(todoElements).toHaveLength(2)
    
    // Verify which ones are shown
    const shownTexts = todoElements.map(el => el.textContent)
    expect(shownTexts).toContain('Test Todo 1')
    expect(shownTexts).toContain('Test Todo 3')
    expect(shownTexts).not.toContain('Test Todo 2')
  })
})

describe('TodoList Component - Edge Cases', () => {
  const mockProps = {
    todos: [],
    onAddTodo: vi.fn(),
    onUpdateTodo: vi.fn(),
    onDeleteTodo: vi.fn(),
    onToggleComplete: vi.fn()
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders correctly with empty todos array', () => {
    render(<TodoList {...mockProps} />)
    
    expect(screen.getByText('Your Tasks')).toBeInTheDocument()
    expect(screen.getByText('No pending tasks')).toBeInTheDocument()
  })
})