import React from 'react';
import type { TodoType } from '../types/Todo';

interface CompletedTasksProps {
  completedTasks: TodoType[];
}

const CompletedTasks: React.FC<CompletedTasksProps> = ({ completedTasks }) => {
  if (completedTasks.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-fit">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Completed Tasks
          <span className="ml-2 bg-emerald-100 text-emerald-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
            {completedTasks.length}
          </span>
        </h2>
        <div className="text-emerald-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {completedTasks.map((task) => (
          <div
            key={task.id}
            className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg hover:bg-emerald-100 transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="mt-1 text-emerald-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-slate-800 line-through">{task.task}</p>
                <p className="text-xs text-slate-500 mt-1">
                  Completed on: {task.isCreatedAt}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-slate-200">
        <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span>Great job! You've completed {completedTasks.length} tasks</span>
        </div>
      </div>
    </div>
  );
};

export default CompletedTasks;