
import { useState } from 'react';
import { Bot, ChevronUp, ChevronDown, Send } from 'lucide-react';
import { survivalKnowledgeBase } from '../lib/survivalData';

export default function OfflineAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{sender: 'user'|'bot', text: string}[]>([
    {sender: 'bot', text: 'Ask about emergency first-aid.'}
  ]);
  const [input, setInput] = useState('');

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = {sender: 'user' as const, text: input};
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: input })
        });
        const data = await response.json();
        setMessages(prev => [...prev, {sender: 'bot', text: data.text || 'Sorry, I couldn\'t find an answer.'}]);
    } catch {
        setMessages(prev => [...prev, {sender: 'bot', text: 'Error connecting to AI. Using manual cache: ' + survivalKnowledgeBase.default}]);
    }
  };

  return (
    <div className={`fixed bottom-20 left-4 right-4 mx-auto max-w-md bg-[#111827] border border-[#333333] rounded-t-lg transition-all ${isOpen ? 'h-80' : 'h-12'}`}>
      <button onClick={() => setIsOpen(!isOpen)} className="w-full h-12 flex items-center justify-between px-4 text-[#FFCC00] font-bold">
        <div className='flex items-center gap-2'><Bot size={20} /> Survival Assistant</div>
        {isOpen ? <ChevronDown /> : <ChevronUp />}
      </button>

      {isOpen && (
        <div className="flex flex-col h-68 p-2 border-t border-[#333333]">
           <div className="flex-1 overflow-y-auto space-y-2 p-1">
            {messages.map((m, i) => (
                <div key={i} className={`p-2 rounded text-xs ${m.sender === 'user' ? 'bg-[#FFCC00] text-black ml-auto' : 'bg-[#333333] text-white'}`}>
                    {m.text}
                </div>
            ))}
            </div>
            <div className="p-1 border-t border-[#333333] flex gap-2">
                <input 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 bg-black text-white p-2 rounded text-xs" 
                    placeholder="Ask..." 
                />
                <button onClick={handleSend} className="text-[#FFCC00]"><Send size={16} /></button>
            </div>
        </div>
      )}
    </div>
  );
}
