import type { TodoType } from '../types/Todo';
import { v4 as uuidv4 } from 'uuid';

export const createTodo = (task: string): TodoType => {
  return {
    id: uuidv4(),
    task: task.trim(),
    isCompleted: false,
    isCreatedAt: new Date().toLocaleString(),
  };
};

export const updateTodoTask = (todos: TodoType[], id: string, newTask: string): TodoType[] => {
  return todos.map(todo => 
    todo.id === id ? { ...todo, task: newTask } : todo
  );
};

export const deleteTodo = (todos: TodoType[], id: string): TodoType[] => {
  return todos.filter(todo => todo.id !== id);
};

export const toggleTodoCompletion = (todos: TodoType[], id: string): TodoType[] => {
  return todos.map(todo => 
    todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
  );
};