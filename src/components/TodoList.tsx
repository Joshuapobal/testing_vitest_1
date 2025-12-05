import React, { useState } from 'react';
import type { TodoType } from '../types/Todo';
import Todo from './Todo';

interface TodoListProps {
  todos: TodoType[];
  onAddTodo: (task: string) => void;
  onUpdateTodo: (id: string, newTask: string) => void;
  onDeleteTodo: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({
  todos,
  onAddTodo,
  onUpdateTodo,
  onDeleteTodo,
  onToggleComplete
}) => {
  const [todoValue, setTodoValue] = useState('');

  const handleAddTodo = () => {
    if (todoValue.trim() === "") {
      alert("Please add todo first and submit");
      return;
    }
    
    onAddTodo(todoValue);
    setTodoValue('');
  };

  const handleUpdateTodo = (id: string) => {
    const todoToUpdate = todos.find(todo => todo.id === id);
    if (!todoToUpdate) {
      alert("Todo not found");
      return;
    }

    const updateTask = prompt("Update your todo", todoToUpdate.task);
    if (typeof updateTask === 'string' && updateTask.trim() !== "") {
      onUpdateTodo(id, updateTask);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  const pendingTodos = todos.filter(todo => !todo.isCompleted);

  return (
    <div className="flex flex-col items-center p-4 w-full">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Your Tasks
          {pendingTodos.length > 0 && (
            <span className="ml-2 bg-amber-100 text-amber-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
              {pendingTodos.length} pending
            </span>
          )}
        </h2>

        {/* Add Todo Input */}
        <div className="flex gap-2 mb-8">
          <input
            type="text"
            value={todoValue}
            onChange={(e) => setTodoValue(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="What needs to be done?"
            className="flex-1 px-5 py-3 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <button
            type="button"
            onClick={handleAddTodo}
            disabled={todoValue.trim() === ""}
            className={`px-6 py-3 font-medium rounded-lg transition-colors ${
              todoValue.trim() === "" 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gray-900 text-white hover:bg-black active:bg-gray-800'
            }`}
          >
            Add task
          </button>
        </div>

        {/* Todo List */}
        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
          {pendingTodos.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-amber-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-700 mb-2">No pending tasks</h3>
              <p className="text-slate-500">Add a new task above or check your completed tasks</p>
            </div>
          ) : (
            pendingTodos.map((todo) => (
              <Todo
                key={todo.id}
                todo={todo}
                onUpdate={handleUpdateTodo}
                onDelete={onDeleteTodo}
                onToggleComplete={onToggleComplete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoList;