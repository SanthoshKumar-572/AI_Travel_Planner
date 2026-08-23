import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { sendAIChatApi } from '../../api/ai';

export const FloatingAIAssistant = ({ currentTrip, onNavigate }) => {
  const { token } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: "Hello! Ask me anything about your trip, places, hotels, food, weather, or routes."
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userQ = input;
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userQ }]);
    setLoading(true);

    const res = await sendAIChatApi(currentTrip?._id, userQ, token);
    setLoading(false);

    if (res.success) {
      setMessages((prev) => [...prev, { sender: 'assistant', text: res.data.reply }]);
    } else {
      setMessages((prev) => [...prev, { sender: 'assistant', text: 'I had trouble answering that just now. Please ask again.' }]);
    }
  };

  return (
    <div className="fixed bottom-20 md:bottom-8 right-5 md:right-8 z-50 flex flex-col items-end">
      {/* Floating Chat Window Modal */}
      {isOpen && (
        <div className="w-[330px] sm:w-[380px] h-[480px] bg-surface border border-outline-variant/40 rounded-2xl shadow-2xl flex flex-col justify-between mb-4 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Modal Header */}
          <div className="bg-primary text-on-primary p-4 flex items-center justify-between border-b border-outline-variant/20">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#fcfaf7] p-1 overflow-hidden border border-outline-variant/40 shadow-sm flex items-center justify-center shrink-0">
                <img src="/assistant-logo.png" alt="AI Assistant Logo" className="w-full h-full object-contain rounded-full" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm">Travel Assistant</h3>
                <p className="text-[11px] text-primary-fixed-dim">Ask me about your trip</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {onNavigate && (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onNavigate('assistant');
                  }}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-xs font-sans text-primary-fixed-dim"
                  title="Expand to Full Page"
                >
                  <span className="material-symbols-outlined text-sm">open_in_full</span>
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-lg text-on-primary"
                title="Close"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start items-start'}`}
              >
                {m.sender === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-[#fcfaf7] p-0.5 border border-outline-variant/40 shadow-xs shrink-0 mt-0.5 flex items-center justify-center overflow-hidden">
                    <img src="/assistant-logo.png" alt="AI Avatar" className="w-full h-full object-contain rounded-full" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-primary text-on-primary font-medium rounded-br-none'
                      : 'bg-surface-container-low border border-outline-variant/30 text-primary rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#fcfaf7] p-0.5 border border-outline-variant/40 shadow-xs shrink-0 flex items-center justify-center overflow-hidden">
                  <img src="/assistant-logo.png" alt="AI Avatar" className="w-full h-full object-contain rounded-full" />
                </div>
                <div className="bg-surface-container-low border border-outline-variant/30 p-3 rounded-2xl text-xs text-secondary flex items-center gap-2 font-sans">
                  <div className="w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  <span>Assistant is thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSend} className="p-3 bg-surface border-t border-outline-variant/30 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 h-10 px-3 rounded-xl border border-outline-variant/50 bg-background text-xs text-primary focus:outline-none focus:border-primary font-sans"
            />
            <button
              type="submit"
              disabled={loading}
              className="h-10 px-4 bg-primary text-on-primary font-sans font-semibold text-xs rounded-xl hover:bg-primary-container transition-all flex items-center gap-1 shrink-0"
            >
              <span>Ask</span>
              <span className="material-symbols-outlined text-xs">send</span>
            </button>
          </form>
        </div>
      )}

      {/* Medium Floating Trigger Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-primary text-on-primary shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center border-2 border-surface relative group p-1.5"
        aria-label="Open AI Travel Assistant"
        title="Need help? Ask Travel Assistant"
      >
        {isOpen ? (
          <span className="material-symbols-outlined text-[26px]">close</span>
        ) : (
          <div className="w-full h-full rounded-full bg-[#fcfaf7] p-1 flex items-center justify-center overflow-hidden shadow-inner">
            <img src="/assistant-logo.png" alt="AI Assistant Icon" className="w-full h-full object-contain rounded-full" />
          </div>
        )}

        {/* Active Indicator Pulse */}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-on-tertiary-container rounded-full border-2 border-surface animate-ping" />
        )}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-on-tertiary-container rounded-full border-2 border-surface" />
        )}
      </button>
    </div>
  );
};

