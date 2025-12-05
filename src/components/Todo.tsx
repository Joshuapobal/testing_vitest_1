import React from 'react';
import type { TodoType } from '../types/Todo';

interface TodoProps {
  todo: TodoType;
  onUpdate: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const Todo: React.FC<TodoProps> = ({ todo, onUpdate, onDelete, onToggleComplete }) => {
  return (
    <div className="flex justify-between items-center p-6 w-full max-w-2xl bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer mb-8">
      <div className="flex items-center gap-4">
        <h3 className={`font-sans font-medium text-lg tracking-wide pr-4 ${
          todo.isCompleted ? 'text-gray-400 line-through' : 'text-white'
        }`}>
          {todo.task}
        </h3>
        <span className="text-gray-400 text-sm">
          Created: {todo.isCreatedAt}
        </span>
      </div>
      <div className="flex gap-3">
        <button 
          onClick={() => onDelete(todo.id)}
          className="bg-rose-600 hover:bg-rose-700 px-5 py-2.5 rounded-lg font-sans text-white font-medium cursor-pointer transition-colors duration-200 active:scale-95"
        >
          Delete
        </button>
        <button
          type='button'
          onClick={() => onUpdate(todo.id)}
          className="bg-amber-600 hover:bg-amber-700 px-5 py-2.5 rounded-lg font-sans text-white font-medium cursor-pointer transition-colors duration-200 active:scale-95"
          disabled={todo.isCompleted}
        >
          Update
        </button>
        <button
        type='button'
          onClick={() => onToggleComplete(todo.id)}
          className={`px-5 py-2.5 rounded-lg font-sans text-white font-medium cursor-pointer transition-colors duration-200 active:scale-95 ${
            todo.isCompleted ? 'bg-gray-600 hover:bg-gray-700' : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
        >
          {todo.isCompleted ? 'Completed' : 'Mark Complete'}
        </button>
      </div>
    </div>
  );
};

export default Todo;