import React, { useState } from 'react';
import { UserPlus, CheckCircle2, Circle, Clock, FileCheck, Laptop, Shield } from 'lucide-react';

interface OnboardingTask {
  id: string;
  title: string;
  category: 'Documentation' | 'IT Setup' | 'Orientation' | 'Compliance';
  done: boolean;
}

export const Onboarding: React.FC = () => {
  const [tasks, setTasks] = useState<OnboardingTask[]>([
    { id: 'T1', title: 'Sign Offer Letter & Employment Agreement', category: 'Documentation', done: true },
    { id: 'T2', title: 'Submit PAN & Aadhaar / Identity Documents', category: 'Documentation', done: true },
    { id: 'T3', title: 'Provision Corporate Email & Slack Workspace', category: 'IT Setup', done: true },
    { id: 'T4', title: 'Dispatch MacBook Pro & Security Tokens', category: 'IT Setup', done: false },
    { id: 'T5', title: 'Schedule 1:1 Welcome Meeting with Team Lead', category: 'Orientation', done: false },
    { id: 'T6', title: 'Complete POSH & Cybersecurity Training Modules', category: 'Compliance', done: false },
  ]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const completedCount = tasks.filter(t => t.done).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Employee Onboarding
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
          Guide new joiners through compliance verification, workstation setup, and orientation.
        </p>
      </div>

      {/* Progress Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Active Cohort: November 2026</span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">Jane Cooper & Cody Fisher (Unassigned)</h3>
            <p className="text-xs text-slate-500">Joined Nov 2026 · Target completion in 7 days</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-slate-900">{progressPercent}%</span>
            <span className="text-xs text-slate-400 block">Tasks Completed ({completedCount}/{tasks.length})</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
          <div
            className="bg-blue-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Checklist */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Onboarding Checklist</h3>
          <span className="text-xs text-slate-400">Click to mark task complete</span>
        </div>

        <div className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className="p-4 flex items-center justify-between hover:bg-slate-50 transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {task.done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 flex-shrink-0" />
                )}
                <div>
                  <span className={`text-xs sm:text-sm font-medium ${task.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                    {task.title}
                  </span>
                  <div className="text-[11px] text-slate-400">{task.category}</div>
                </div>
              </div>

              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                task.done ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
              }`}>
                {task.done ? 'Done' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
