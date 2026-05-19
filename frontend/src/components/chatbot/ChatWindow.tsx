import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Send, Paperclip, Mic, X, MessageSquare } from 'lucide-react';
import api from '../../services/api';
import AIMessage from './AIMessage';
import UserMessage from './UserMessage';
import TypingIndicator from './TypingIndicator';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatWindow() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Welcome to the AI Copilot console. Ask me about classification metadata, queue routing rules, or system health checks.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.concat(userMsg).map(m => ({ role: m.role, content: m.content }));
      const res = await api.post('/chat', { messages: history });
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Operational error: failed to resolve GPT model response.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 w-96 h-[500px] z-50 rounded-2xl border border-white/[0.07] bg-[#08080c]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex h-14 items-center justify-between px-4 border-b border-white/[0.07] bg-[#0c0c12]/50">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#6366f1] to-[#00d4aa] text-white">
                  <Cpu size={14} />
                </div>
                <div>
                  <span className="text-xs font-bold text-white tracking-wide">AI Copilot Assistant</span>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d4aa] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00d4aa]"></span>
                    </span>
                    <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Active session</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors p-1"
              >
                <X size={15} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((msg, idx) => (
                msg.role === 'assistant' ? (
                  <AIMessage key={idx} content={msg.content} />
                ) : (
                  <UserMessage key={idx} content={msg.content} />
                )
              ))}
              {loading && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-white/[0.07] bg-[#0c0c12]/50 flex gap-2">
              <div className="flex-1 bg-white/[0.02] border border-white/[0.07] rounded-xl px-3 flex items-center gap-2 focus-within:border-[#6366f1]/50 focus-within:shadow-[0_0_15px_rgba(99,102,241,0.15)] transition-all">
                <button type="button" className="text-gray-500 hover:text-gray-300 transition-colors p-1">
                  <Paperclip size={14} />
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 bg-transparent text-xs text-white placeholder-gray-600 focus:outline-none py-2.5 font-sans"
                />
                <button type="button" className="text-gray-500 hover:text-gray-300 transition-colors p-1">
                  <Mic size={14} />
                </button>
              </div>
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-[#6366f1] to-[#00d4aa] text-black flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                <Send size={14} className="text-white" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-br from-[#6366f1] to-[#00d4aa] text-white flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)] z-50 border border-white/10"
      >
        {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
      </motion.button>
    </>
  );
}
