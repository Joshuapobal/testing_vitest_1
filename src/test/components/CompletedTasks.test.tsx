import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CompletedTasks from '../../components/CompletedTasks'
import type { TodoType } from '../../types/Todo'

const mockCompletedTasks: TodoType[] = [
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

describe('CompletedTasks Component', () => {
  it('renders completed tasks with correct count', () => {
    render(<CompletedTasks completedTasks={mockCompletedTasks} />)
    
    expect(screen.getByText('Completed Tasks')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument() // Count badge
    expect(screen.getByText('Completed Todo 1')).toBeInTheDocument()
    expect(screen.getByText('Completed Todo 2')).toBeInTheDocument()
    expect(screen.getByText(/Great job! You've completed 2 tasks/)).toBeInTheDocument()
  })

  it('shows completion date for each task', () => {
    render(<CompletedTasks completedTasks={mockCompletedTasks} />)
    
    expect(screen.getByText('Completed on: 2024-01-01 10:00:00')).toBeInTheDocument()
    expect(screen.getByText('Completed on: 2024-01-01 11:00:00')).toBeInTheDocument()
  })

  it('returns null when no completed tasks', () => {
    const { container } = render(<CompletedTasks completedTasks={[]} />)
    expect(container.firstChild).toBeNull()
  })

  it('applies correct styling for completed tasks', () => {
    render(<CompletedTasks completedTasks={mockCompletedTasks} />)
    
    const taskElements = screen.getAllByText(/Completed Todo/)
    taskElements.forEach(element => {
      expect(element).toHaveClass('line-through')
    })
  })
})