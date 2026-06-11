import { LayoutDashboard, AlertTriangle, Users, MapPin, Radio, ShieldAlert } from 'lucide-react';
import { useState, useEffect } from 'react';
import { collection, onSnapshot, updateDoc, doc } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError, auth, getUserRole, UserRole } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { motion } from 'motion/react';

const stats = [
  { name: 'Total Incidents', value: '143', icon: LayoutDashboard },
  { name: 'Critical (SOS)', value: '23', icon: AlertTriangle, color: 'text-red-500' },
  { name: 'Teams Active', value: '18', icon: Users },
  { name: 'People Affected', value: '2,847', icon: MapPin },
];

export default function Dashboard() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (user) {
            const userRole = await getUserRole(user);
            setRole(userRole);
        } else {
            setRole(null);
        }
        setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (role !== UserRole.RESPONDER && role !== UserRole.VOLUNTEER) return;
    
    // Fetch Incidents
    const path = 'incidents';
    const unsubscribeIncidents = onSnapshot(
      collection(db, path),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setIncidents(data);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    // Fetch Alerts
    const alertsPath = 'global-alerts';
    const unsubscribeAlerts = onSnapshot(
      collection(db, alertsPath),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setAlerts(data);
      }
    );
    
    return () => { unsubscribeIncidents(); unsubscribeAlerts(); };
  }, [role]);

  if (loading) return <div className="text-white p-6">Authenticating...</div>;
  // Make the dashboard accessible for everyone, but highlight responder functions if they are authorized
  const isResponder = role === UserRole.RESPONDER || role === UserRole.VOLUNTEER;

  const handleDispatch = async (id: string) => {
    try {
      const docRef = doc(db, 'incidents', id);
      await updateDoc(docRef, { dispatched: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `incidents/${id}`);
    }
  };



  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-black text-white min-h-screen p-4 md:p-8 font-mono"
    >
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b-4 border-red-600 pb-4 mb-8 flex justify-between items-end"
      >
        <h1 className="text-5xl font-black uppercase tracking-tighter italic">CRISIS_OS</h1>
        <div className="text-right">
          <p className="text-xs text-gray-500 uppercase">Status</p>
          <p className="text-xl font-bold text-red-500 animate-pulse">ACTIVE FEED</p>
        </div>
      </motion.header>
      
      <motion.section 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8"
      >
        <div className="border border-yellow-500 p-6 bg-zinc-950">
            <h2 className="text-yellow-500 font-bold uppercase mb-4">Urgent Alerts</h2>
            {alerts.length === 0 ? (
                <p className="text-gray-500 text-sm">No active alerts.</p>
            ) : (
                <div className="space-y-4">
                    {alerts.map((alert, i) => (
                        <div key={alert.id || i} className="border-l-4 border-yellow-500 pl-4 py-1">
                            <p className="font-bold text-white text-lg">{alert.title}</p>
                            <p className="text-yellow-500 text-xs font-bold">{alert.severity} | {alert.location}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
        <div className="border border-white p-6 bg-zinc-950">
            <h2 className="text-white font-bold uppercase mb-4">Command Actions</h2>
            <div className="grid grid-cols-2 gap-4">
                <button className="bg-red-600 p-4 font-bold uppercase hover:bg-red-700">Trigger SOS</button>
                <button className="bg-white text-black p-4 font-bold uppercase">Report Data</button>
            </div>
        </div>
      </motion.section>

      {/* Incident List */}
      <div className="border-t-4 border-white pt-8">
        <h3 className="text-2xl font-bold uppercase mb-6">Real-Time Incident Stream</h3>
        <motion.div 
          className="space-y-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
        >
            {incidents.map((inc, i) => (
                <motion.div 
                    key={inc.id || i} 
                    variants={{
                        hidden: { x: -20, opacity: 0 },
                        visible: { x: 0, opacity: 1 }
                    }}
                    className="border border-zinc-700 p-4 hover:border-yellow-500 transition-colors"
                >
                    <div className="flex justify-between items-center">
                        <span className="font-bold text-red-500 uppercase text-sm">Priority: High</span>
                        <span className="text-xs text-gray-500">{new Date().toLocaleTimeString()}</span>
                    </div>
                    <p className="text-xl my-2 tracking-tight">{inc.text}</p>
                    {isResponder && !inc.dispatched && (
                      <button 
                        onClick={() => handleDispatch(inc.id)}
                        className="bg-zinc-800 border border-zinc-600 px-4 py-2 hover:bg-yellow-500 hover:text-black transition-all font-bold"
                    >
                        DISPATCH
                    </button>
                    )}
                </motion.div>
            ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
