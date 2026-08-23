import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { sendAIChatApi } from '../../api/ai';

export const AIAssistant = ({ currentTrip }) => {
  const { token } = useAuth();
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: "Hello! Ask me about places, hotels, food, weather, routes, or your trip plan."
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
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-surface border border-outline-variant/30 rounded-2xl p-6 md:p-8 flex items-center justify-between shadow-sm">
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary">Need Help?</h1>
          <p className="text-sm text-on-surface-variant font-sans mt-1">
            Ask me about places, hotels, food, weather, routes, or your trip.
          </p>
        </div>
        <div className="w-14 h-14 rounded-full bg-[#fcfaf7] p-1.5 border border-outline-variant/40 shrink-0 shadow-sm flex items-center justify-center overflow-hidden">
          <img src="/assistant-logo.png" alt="AI Assistant Emblem" className="w-full h-full object-contain rounded-full" />
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-surface border border-outline-variant/30 rounded-2xl p-6 md:p-8 min-h-[460px] flex flex-col justify-between space-y-6 shadow-sm">
        <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start items-start'}`}
            >
              {m.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-[#fcfaf7] p-1 border border-outline-variant/40 shadow-xs shrink-0 mt-0.5 flex items-center justify-center overflow-hidden">
                  <img src="/assistant-logo.png" alt="AI Avatar" className="w-full h-full object-contain rounded-full" />
                </div>
              )}
              <div
                className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed font-sans ${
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
            <div className="flex justify-start items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#fcfaf7] p-1 border border-outline-variant/40 shadow-xs shrink-0 flex items-center justify-center overflow-hidden">
                <img src="/assistant-logo.png" alt="AI Avatar" className="w-full h-full object-contain rounded-full" />
              </div>
              <div className="bg-surface-container-low border border-outline-variant/30 p-4 rounded-2xl text-xs text-secondary flex items-center gap-2 font-sans">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span>Travel Assistant is thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="flex gap-3 pt-4 border-t border-outline-variant/30">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question..."
            className="flex-1 h-12 px-4 rounded-xl border border-outline-variant/50 bg-background text-xs sm:text-sm text-primary focus:outline-none focus:border-primary font-sans"
          />
          <button
            type="submit"
            disabled={loading}
            className="h-12 px-7 bg-primary text-on-primary font-sans font-semibold text-xs sm:text-sm rounded-xl hover:bg-primary-container transition-all shadow-sm flex items-center gap-2"
          >
            <span>Ask</span>
            <span className="material-symbols-outlined text-sm">send</span>
          </button>
        </form>
      </div>
    </div>
  );
};


