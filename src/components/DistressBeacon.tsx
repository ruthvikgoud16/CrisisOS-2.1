
import { useState, useEffect } from 'react';
import { AlertCircle, Zap, User, AlertTriangle } from 'lucide-react';

export default function DistressBeacon() {
  const [strobe, setStrobe] = useState(false);
  const [status, setStatus] = useState<'neutral' | 'safety' | 'danger'>('neutral');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (strobe) {
      interval = setInterval(() => {
        // Toggle screen background or similar effect
      }, 500);
    }
    return () => clearInterval(interval);
  }, [strobe]);

  const getStatusConfig = () => {
    switch (status) {
      case 'safety': return { color: 'bg-green-600', text: 'I AM SAFE' };
      case 'danger': return { color: 'bg-red-600', text: 'HELP REQUIRED' };
      default: return { color: 'bg-gray-800', text: 'NEUTRAL' };
    }
  };

  const config = getStatusConfig();

  return (
    <div className={`fixed inset-0 z-50 p-6 flex flex-col gap-6 text-white transition-colors ${status === 'danger' ? 'bg-red-900' : status === 'safety' ? 'bg-green-900' : 'bg-black'}`}>
      <h2 className="text-3xl font-black uppercase text-center tracking-tighter text-[#FFCC00]">Distress Beacon</h2>
      
      <div className={`flex-1 flex flex-col items-center justify-center border-4 rounded-xl font-black text-4xl ${config.color}`}>
        {config.text}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button onClick={() => { if (navigator.vibrate) navigator.vibrate(50); setStatus('safety'); }} className="bg-green-600 p-6 rounded-lg font-bold">I'm Safe</button>
        <button onClick={() => { if (navigator.vibrate) navigator.vibrate(200); setStatus('danger'); }} className="bg-red-600 p-6 rounded-lg font-bold">Need Help</button>
      </div>

      <button onClick={() => { if (navigator.vibrate) navigator.vibrate(50); setStrobe(!strobe); }} className={`p-6 rounded-lg font-bold flex items-center justify-center gap-2 ${strobe ? 'bg-yellow-400 text-black' : 'bg-gray-700'}`}>
        <Zap /> {strobe ? 'STROBE ACTIVE' : 'ACTIVATE STROBE'}
      </button>

      <div className="bg-black p-4 rounded-lg flex items-center gap-4">
        <User className="text-[#FFCC00]" size={32} />
        <div>
            <p className="font-bold">MEDICAL PROFILE (ICE)</p>
            <p className="text-xs text-gray-400">Blood Type: O+ | Allergies: Penicillin</p>
        </div>
      </div>
    </div>
  );
}
