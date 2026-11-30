import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PayroleLogo } from '../common/PayroleLogo';

interface HRAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const HRAssistantDrawer: React.FC<HRAssistantDrawerProps> = ({ isOpen, onClose }) => {
  const { 
    totalEmployees, 
    techEmployees, 
    nonTechEmployees, 
    unassignedEmployees, 
    todayAttendanceRatio, 
    attendanceBreakdown,
    currentPayrollStatus,
    currentPayrollMonth,
    pendingLeavesCount,
    lastPayrollAmount
  } = useApp();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `Hello! I am your PayroleHR Assistant. I can help you with workforce queries, attendance status, leave requests, or payroll runs. What would you like to know?`,
      timestamp: 'Just now',
    },
  ]);

  if (!isOpen) return null;

  const quickPrompts = [
    "Who is late today?",
    "Show department breakdown",
    "What is current payroll status?",
    "How many pending leave requests?",
  ];

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Formulate smart response
    setTimeout(() => {
      let reply = "";
      const lower = query.toLowerCase();

      if (lower.includes('late') || lower.includes('attendance')) {
        reply = `Today's attendance stands at ${todayAttendanceRatio} marked. Breakdown: ${attendanceBreakdown.late} employees arrived late (Arlene McCoy, Albert Flores, Savannah Nguyen), ${attendanceBreakdown.present} on time, and ${attendanceBreakdown.notMarked} not yet marked.`;
      } else if (lower.includes('department') || lower.includes('headcount') || lower.includes('breakdown')) {
        reply = `We have ${totalEmployees} total staff across 3 segments: \n• Non Technology: ${nonTechEmployees} staff \n• Technology: ${techEmployees} staff \n• Unassigned: ${unassignedEmployees} staff.`;
      } else if (lower.includes('payroll') || lower.includes('salary') || lower.includes('pay')) {
        reply = `The payroll cycle for ${currentPayrollMonth} is currently in '${currentPayrollStatus}' status. Last recorded net pay is ${lastPayrollAmount}. You can click 'Run payroll' on the dashboard header to finalize and disburse.`;
      } else if (lower.includes('leave') || lower.includes('pending')) {
        reply = `There is currently ${pendingLeavesCount} pending leave request: Courtney Henry requested 3 days Annual Leave for Nov 28–30. You can review and approve it from the Leaves page.`;
      } else if (lower.includes('policy') || lower.includes('rule')) {
        reply = `Ameego Labs standard policy: 18 paid annual leaves, 12 casual/sick leaves per year. Standard work hours are 09:00 AM to 06:00 PM with core overlap hours from 10:00 to 16:00.`;
      } else {
        reply = `According to our HR records for Ameego Labs, we currently manage ${totalEmployees} employees, today's attendance is ${todayAttendanceRatio}, and ${pendingLeavesCount} leave request awaits authorization. Let me know if you need specific employee records or payroll exports!`;
      }

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <PayroleLogo size="sm" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-white">HR Assistant</h3>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[11px] text-slate-300">Workforce & Policy Advisory</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Prompts */}
        <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2 overflow-x-auto">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSend(prompt)}
              className="text-[11px] bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 px-2.5 py-1 rounded-full whitespace-nowrap transition cursor-pointer text-slate-600 shadow-2xs font-medium"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/30">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="flex-shrink-0 mt-0.5">
                  <PayroleLogo size="sm" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-xs shadow-sm'
                    : 'bg-white text-slate-800 rounded-bl-xs border border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] whitespace-pre-line'
                }`}
              >
                {msg.text}
                <div
                  className={`text-[10px] mt-1 ${
                    msg.sender === 'user' ? 'text-blue-100' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-3.5 border-t border-slate-100 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about employees, payroll, or leaves..."
              className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
