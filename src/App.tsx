import React, { useState, useMemo } from 'react';
import TodoList from './components/TodoList';
import CompletedTasks from './components/CompletedTasks';
import type { TodoType } from './types/Todo';

const App: React.FC = () => {
  const [todos, setTodos] = useState<TodoType[]>([]);

  // Calculate completed tasks
  const completedTasks = useMemo(() => {
    return todos.filter(todo => todo.isCompleted);
  }, [todos]);

  const totalTasks = todos.length;
  const totalCompleted = completedTasks.length;

  // Handle adding a new todo (passed to TodoList)
  const handleAddTodo = (task: string) => {
    const newTodo: TodoType = {
      id: Date.now().toString(),
      task: task.trim(),
      isCompleted: false,
      isCreatedAt: new Date().toLocaleString(),
    };
    setTodos(prev => [...prev, newTodo]);
  };

  // Handle updating a todo
  const handleUpdateTodo = (id: string, newTask: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, task: newTask } : todo
      )
    );
  };

  // Handle deleting a todo
  const handleDeleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  // Handle toggling completion
  const handleToggleComplete = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  return (
    <div className="bg-gradient-to-b from-amber-50 to-amber-100 min-h-screen w-full">
      <div className="max-w-7xl mx-auto px-4">
        <header className="py-12 text-center">
          <h1 className="text-slate-800 font-sans font-bold text-4xl mb-4">
            Welcome To My TodoList App
          </h1>
          <p className="text-slate-600 text-lg">
            Stay organized and boost your productivity
          </p>
        </header>
        
        {/* Stats Bar */}
        <div className="max-w-6xl mx-auto mb-8 p-4 bg-white rounded-xl shadow-md">
          <div className="flex justify-between items-center">
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-800">{totalTasks}</div>
                <div className="text-sm text-slate-600">Total Tasks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">{totalCompleted}</div>
                <div className="text-sm text-slate-600">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">{totalTasks - totalCompleted}</div>
                <div className="text-sm text-slate-600">Pending</div>
              </div>
            </div>
            {totalCompleted > 0 && (
              <div className="text-sm text-slate-500">
                {Math.round((totalCompleted / totalTasks) * 100)}% Completed
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Todo List */}
          <main className="flex-1">
            <TodoList
              todos={todos}
              onAddTodo={handleAddTodo}
              onUpdateTodo={handleUpdateTodo}
              onDeleteTodo={handleDeleteTodo}
              onToggleComplete={handleToggleComplete}
            />
          </main>

          {/* Completed Tasks Sidebar - Only shows when there are completed tasks */}
          {completedTasks.length > 0 && (
            <aside className="lg:w-80">
              <CompletedTasks completedTasks={completedTasks} />
            </aside>
          )}
        </div>
        
        <footer className="mt-12 pt-8 pb-4 text-center text-slate-500 border-t border-slate-200">
          <p className="text-sm">
            {totalTasks > 0 
              ? `You've completed ${totalCompleted} out of ${totalTasks} tasks`
              : 'Add your first task to get started!'
            }
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;