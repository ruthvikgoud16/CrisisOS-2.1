import { useState } from 'react';

export default function VolunteerRegistry() {
    const [name, setName] = useState('');
    const [zone, setZone] = useState('Zone A');

    return (
        <div className="p-6 text-white min-h-screen bg-black font-mono">
            <h2 className="text-3xl font-bold mb-8 uppercase tracking-tighter border-b-2 border-yellow-500 pb-2">Community Volunteer Registry</h2>
            <form className="bg-zinc-900 p-6 rounded-lg border border-zinc-700 flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); navigator.vibrate(50); alert('Registered successfully!'); }}>
                <input placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} className="p-3 bg-gray-900 rounded border border-gray-700" required />
                <select value={zone} onChange={e => setZone(e.target.value)} className="p-3 bg-gray-900 rounded border border-gray-700">
                    <option>Zone A</option>
                    <option>Zone B</option>
                    <option>Zone C</option>
                </select>
                <button type="submit" className="p-3 bg-yellow-500 text-black rounded font-bold hover:bg-yellow-600 transition-colors">Register to Volunteer</button>
            </form>
        </div>
    );
}
