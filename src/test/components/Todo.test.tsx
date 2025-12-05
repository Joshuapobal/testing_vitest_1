import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Todo from '../../components/Todo'
import type { TodoType } from '../../types/Todo'

const mockTodo: TodoType = {
  id: '1',
  task: 'Test Todo',
  isCompleted: false,
  isCreatedAt: '2024-01-01 10:00:00'
}

describe('Todo Component', () => {
  const mockProps = {
    todo: mockTodo,
    onUpdate: vi.fn(),
    onDelete: vi.fn(),
    onToggleComplete: vi.fn()
  }

  it('renders todo with correct information', () => {
    render(<Todo {...mockProps} />)
    
    expect(screen.getByText('Test Todo')).toBeInTheDocument()
    expect(screen.getByText('Created: 2024-01-01 10:00:00')).toBeInTheDocument()
    expect(screen.getByText('Update')).toBeInTheDocument()
    expect(screen.getByText('Delete')).toBeInTheDocument()
  })

it('calls onToggleComplete when complete button is clicked', () => {
  render(<Todo {...mockProps} />)
  
  // Find the button by its text content (which is conditional)
  const completeButton = screen.getByRole('button', { name: /Mark Complete/i })
  fireEvent.click(completeButton)
  
  expect(mockProps.onToggleComplete).toHaveBeenCalledWith('1')
})

it('shows "Completed" text when todo is completed', () => {
  const completedTodo = { ...mockTodo, isCompleted: true }
  render(<Todo {...mockProps} todo={completedTodo} />)
  
  // Button should show "Completed" when todo is completed
  expect(screen.getByRole('button', { name: /Completed/i })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /Mark Complete/i })).not.toBeInTheDocument()
})

it('shows "Mark Complete" text when todo is not completed', () => {
  // Ensure todo is not completed
  const pendingTodo = { ...mockTodo, isCompleted: false }
  render(<Todo {...mockProps} todo={pendingTodo} />)
  
  // Button should show "Mark Complete" when todo is pending
  expect(screen.getByRole('button', { name: /Mark Complete/i })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /Completed/i })).not.toBeInTheDocument()
})

it('has correct styling based on completion status', () => {
  // Test for pending todo
  const pendingTodo = { ...mockTodo, isCompleted: false }
  const { rerender } = render(<Todo {...mockProps} todo={pendingTodo} />)
  
  const pendingButton = screen.getByRole('button', { name: /Mark Complete/i })
  expect(pendingButton).toHaveClass('bg-emerald-600')
  expect(pendingButton).toHaveClass('hover:bg-emerald-700')
  expect(pendingButton).not.toHaveClass('bg-gray-600')
  
  // Test for completed todo
  const completedTodo = { ...mockTodo, isCompleted: true }
  rerender(<Todo {...mockProps} todo={completedTodo} />)
  
  const completedButton = screen.getByRole('button', { name: /Completed/i })
  expect(completedButton).toHaveClass('bg-gray-600')
  expect(completedButton).toHaveClass('hover:bg-gray-700')
  expect(completedButton).not.toHaveClass('bg-emerald-600')
})

  it('calls onUpdate when update button is clicked', () => {
    render(<Todo {...mockProps} />)
    
    const editButton = screen.getByText('Update')
    fireEvent.click(editButton)
    
    expect(mockProps.onUpdate).toHaveBeenCalledWith('1')
  })

  it('calls onDelete when delete button is clicked', () => {
    render(<Todo {...mockProps} />)
    
    const deleteButton = screen.getByText('Delete')
    fireEvent.click(deleteButton)
    
    expect(mockProps.onDelete).toHaveBeenCalledWith('1')
  })

  it('shows line-through style when todo is completed', () => {
    const completedTodo = { ...mockTodo, isCompleted: true }
    render(<Todo {...mockProps} todo={completedTodo} />)
    
    const todoText = screen.getByText('Test Todo')
    expect(todoText).toHaveClass('line-through')
  })

  it('disables edit button when todo is completed', () => {
    const completedTodo = { ...mockTodo, isCompleted: true }
    render(<Todo {...mockProps} todo={completedTodo} />)
    
    const editButton = screen.getByText('Update')
    expect(editButton).toBeDisabled()
  })
})