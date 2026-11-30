import React, { useState } from 'react';
import { Briefcase, Plus, Users, CheckCircle2, Clock, MapPin, Search } from 'lucide-react';

interface JobRequisition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  applicants: number;
  status: 'Active' | 'Draft' | 'Closed';
}

export const Recruitment: React.FC = () => {
  const [jobs, setJobs] = useState<JobRequisition[]>([
    { id: 'JOB-101', title: 'Senior React / TypeScript Developer', department: 'Technology', location: 'Remote / Bengaluru', type: 'Full-time', applicants: 14, status: 'Active' },
    { id: 'JOB-102', title: 'HR Operations Lead', department: 'Non Technology', location: 'Bengaluru Office', type: 'Full-time', applicants: 8, status: 'Active' },
    { id: 'JOB-103', title: 'Backend Cloud Architect (Go/Node)', department: 'Technology', location: 'Hybrid', type: 'Full-time', applicants: 21, status: 'Active' },
    { id: 'JOB-104', title: 'Product Marketing Manager', department: 'Non Technology', location: 'Remote', type: 'Full-time', applicants: 5, status: 'Draft' },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDept, setNewDept] = useState('Technology');

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newJob: JobRequisition = {
      id: `JOB-${jobs.length + 101}`,
      title: newTitle.trim(),
      department: newDept,
      location: 'Bengaluru / Remote',
      type: 'Full-time',
      applicants: 0,
      status: 'Active'
    };
    setJobs([newJob, ...jobs]);
    setModalOpen(false);
    setNewTitle('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Recruitment & Hiring Pipeline
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
            Post job vacancies, manage candidate applications, and track talent interviews.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#0080ff] hover:bg-[#0070e0] text-white font-medium text-xs sm:text-sm rounded-xl shadow-sm transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Post New Job Opening</span>
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Active Positions</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">3 Requisitions</div>
          <span className="text-[11px] text-emerald-600 font-medium">Accepting applications</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Total Candidates</span>
          <div className="text-2xl font-bold text-blue-600 mt-1">48 Applicants</div>
          <span className="text-[11px] text-slate-400">In screening pipeline</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Scheduled Interviews</span>
          <div className="text-2xl font-bold text-purple-600 mt-1">6 Interviews</div>
          <span className="text-[11px] text-purple-600 font-medium">This week</span>
        </div>
      </div>

      {/* Job Openings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md transition">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  {job.department}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-2">{job.title}</h3>
                <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {job.location}
                  </span>
                  <span>•</span>
                  <span>{job.type}</span>
                </div>
              </div>

              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                job.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {job.status}
              </span>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">
                <strong className="text-slate-900">{job.applicants}</strong> Candidates Applied
              </span>
              <button className="text-blue-600 hover:text-blue-700 font-semibold cursor-pointer">
                View Candidates →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-md border border-slate-200 shadow-2xl p-6">
            <h3 className="font-bold text-base text-slate-900 mb-4">Create Job Requisition</h3>
            <form onSubmit={handleCreateJob} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Lead Product Designer"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Department</label>
                <select
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm bg-white"
                >
                  <option value="Technology">Technology</option>
                  <option value="Non Technology">Non Technology</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-xl hover:bg-blue-500 cursor-pointer"
                >
                  Publish Opening
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
