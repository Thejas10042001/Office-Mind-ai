import React, { useState, useEffect } from 'react';
import { CheckSquare, Calendar, Plus, Clock, AlertCircle, Tag, CheckCircle2, Circle } from 'lucide-react';
import { TaskItem, AgentId } from '../types';

export const TaskCalendarView: React.FC = () => {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');
  const [newDueDate, setNewDueDate] = useState('');

  const fetchTasks = () => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data.tasks || []))
      .catch(err => console.warn('Fetch tasks error:', err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async () => {
    if (!newTitle) return;
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTitle,
        priority: newPriority,
        dueDate: newDueDate || new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
        assignedAgent: 'task'
      })
    });
    const data = await res.json();
    if (data.success) {
      setNewTitle('');
      fetchTasks();
    }
  };

  const toggleTaskStatus = async (task: TaskItem) => {
    const nextStatus = task.status === 'completed' ? 'todo' : 'completed';
    const res = await fetch(`/api/tasks/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus })
    });
    const data = await res.json();
    if (data.success) {
      fetchTasks();
    }
  };

  const pendingTasks = tasks.filter(t => t.status !== 'completed');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950 p-6 overflow-y-auto space-y-6 custom-scrollbar">
      {/* Header Banner */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center space-x-3">
        <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
          <CheckSquare className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Task Management & Calendar Schedule Planner
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Priority matrix tracking, deadline enforcement, and calendar conflict resolution powered by Task & Calendar Agents.
          </p>
        </div>
      </div>

      {/* New Task Creator Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          placeholder="New Task Title (e.g. Schedule Q4 Sales Review)..."
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          className="flex-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none"
        />
        <select
          value={newPriority}
          onChange={e => setNewPriority(e.target.value as any)}
          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none"
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
          <option value="urgent">Urgent Priority</option>
        </select>
        <input
          type="date"
          value={newDueDate}
          onChange={e => setNewDueDate(e.target.value)}
          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none"
        />
        <button
          onClick={handleCreateTask}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-1.5 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </div>

      {/* Kanban / Tasks Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Active Pending Tasks */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center justify-between">
            <span>In Progress & To Do ({pendingTasks.length})</span>
            <span className="text-xs text-amber-500 font-semibold">Active Matrix</span>
          </h3>

          <div className="space-y-2">
            {pendingTasks.map((task) => (
              <div
                key={task.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex items-start justify-between space-x-3 group hover:border-teal-500/50 transition-all"
              >
                <div className="flex items-start space-x-3">
                  <button
                    onClick={() => toggleTaskStatus(task)}
                    className="mt-0.5 text-slate-400 hover:text-teal-600 transition-colors"
                  >
                    <Circle className="w-5 h-5" />
                  </button>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                      {task.title}
                    </h4>
                    {task.description && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                        {task.description}
                      </p>
                    )}
                    <div className="flex items-center space-x-2 pt-1 text-[10px]">
                      <span className={`px-2 py-0.5 rounded font-semibold border ${
                        task.priority === 'urgent' ? 'bg-rose-100 text-rose-700 border-rose-200' :
                        task.priority === 'high' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                        'bg-slate-100 text-slate-700 border-slate-200'
                      }`}>
                        {task.priority.toUpperCase()}
                      </span>
                      {task.dueDate && (
                        <span className="text-slate-400 flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>Due {task.dueDate}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center justify-between">
            <span>Completed Tasks ({completedTasks.length})</span>
            <span className="text-xs text-emerald-500 font-semibold">Archived</span>
          </h3>

          <div className="space-y-2">
            {completedTasks.map((task) => (
              <div
                key={task.id}
                className="p-4 rounded-2xl bg-slate-100/70 dark:bg-slate-900/40 border border-slate-200/70 dark:border-slate-800/60 shadow-2xs flex items-center justify-between opacity-80"
              >
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleTaskStatus(task)}
                    className="text-emerald-500 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <span className="line-through text-xs font-medium text-slate-500 dark:text-slate-400">
                    {task.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
