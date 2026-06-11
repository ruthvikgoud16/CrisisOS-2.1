import { useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function AlertListener() {
  useEffect(() => {
    // Request notification permission on first interaction
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }

    const q = query(collection(db, 'global-alerts'), orderBy('createdAt', 'desc'), limit(1));
    
    // We only care about new alerts
    const unsubscribe = onSnapshot(q, (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === 'added') {
          // Play alert sound (Web Audio API)
          try {
            const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
            
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.5);
          } catch (e) {
            console.error('Audio playback failed', e);
          }

          // Show Notification
          if (Notification.permission === 'granted') {
            new Notification('🚨 CrisisOS Alert', {
              body: 'New emergency report incoming.',
              icon: '/vite.svg',
              badge: '/vite.svg'
            });
          }
        }
      });
    });

    return () => unsubscribe();
  }, []);

  return null;
}
