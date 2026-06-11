import { useNavigate } from 'react-router-dom';
import { Mail, Smartphone, Apple } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase';

export default function Login() {
  const navigate = useNavigate();
  const provider = new GoogleAuthProvider();

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate('/dashboard');
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-[#000000]">
      <div className="w-full max-w-sm p-8 bg-[#000000] border border-[#333333] rounded-sm text-white">
        <h1 className="text-4xl font-black text-[#FFCC00] mb-2 uppercase tracking-tighter">CrisisOS</h1>
        <p className="text-gray-400 mb-8 font-mono text-sm tracking-wider">SECURE EMERGENCY OPERATIONS</p>
        
        <div className="flex flex-col gap-4">
          <button onClick={handleGoogleLogin} className="flex items-center justify-center gap-3 w-full p-4 bg-[#FFCC00] text-black font-bold rounded-sm hover:bg-[#ffe066]">
            <Mail size={20} /> Continue with Google
          </button>
          
          <button className="flex items-center justify-center gap-3 w-full p-4 bg-[#333333] text-white font-bold rounded-sm hover:bg-[#444444]">
            <Apple size={20} /> Continue with Apple
          </button>
          
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center justify-center gap-3 w-full p-4 bg-[#333333] text-white font-bold rounded-sm hover:bg-[#444444]"
          >
            <Smartphone size={20} /> Login with Mobile
          </button>
        </div>
        <p className="text-xs text-gray-600 mt-8 text-center uppercase tracking-widest">Authorized Personnel Only</p>
      </div>
    </div>
  );
}
