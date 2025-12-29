
import React, { useState, useEffect } from 'react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEMO_STEPS = [
  { role: 'user', content: "Hi Nova! I need to automate my Shopify support." },
  { role: 'assistant', content: "I'd love to help! I can sync with your catalog and handle 85% of queries like 'Where is my order?' automatically." },
  { role: 'user', content: "Can you handle multi-language?" },
  { role: 'assistant', content: "Oui! Si! Ja! I support over 95 languages natively. Want to see my Pro dashboard?" }
];

const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [visibleMessages, setVisibleMessages] = useState<typeof DEMO_STEPS>([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setVisibleMessages([]);
      playDemo();
    }
  }, [isOpen]);

  const playDemo = async () => {
    for (let i = 0; i < DEMO_STEPS.length; i++) {
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 1200));
      setIsTyping(false);
      setVisibleMessages(prev => [...prev, DEMO_STEPS[i]]);
      await new Promise(r => setTimeout(r, 800));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:justify-end p-4 sm:p-12 pointer-events-none">
      <div className="w-full max-w-sm sm:max-w-md glass rounded-3xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] border border-white/20 flex flex-col pointer-events-auto animate-in slide-in-from-bottom-12 fade-in duration-500">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white">
              <i className="fa-solid fa-bolt text-sm"></i>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight">Mini Demo</h3>
              <div className="flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-[10px] text-indigo-100 font-medium uppercase">Interactive</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-colors"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Chat Body */}
        <div className="h-[320px] overflow-y-auto p-6 space-y-4 bg-black/40 custom-scrollbar">
          {visibleMessages.length === 0 && !isTyping && (
            <p className="text-gray-500 text-xs text-center py-10 italic">Initializing demo simulation...</p>
          )}
          {visibleMessages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
              <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none shadow-md' 
                  : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/5'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white/10 px-4 py-3 rounded-2xl rounded-tl-none border border-white/5 flex space-x-1 items-center">
                <div className="w-1 h-1 bg-indigo-400 rounded-full animate-bounce"></div>
                <div className="w-1 h-1 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1 h-1 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-white/10 bg-white/5 flex items-center justify-center">
          <button 
            onClick={onClose}
            className="w-full bg-white text-indigo-600 py-3 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-all flex items-center justify-center space-x-2"
          >
            <span>Get Started Now</span>
            <i className="fa-solid fa-arrow-right text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemoModal;
