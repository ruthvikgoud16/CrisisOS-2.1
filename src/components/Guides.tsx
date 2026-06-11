export default function Guides() {
    const guides = [
        { title: 'First Aid: Bleeding', desc: 'Apply direct pressure, elevate the area, and keep the victim warm.' },
        { title: 'Fire Evacuation', desc: 'Stay low to the ground, follow exit signs, do not use elevators.' },
        { title: 'Emergency Kit Checklist', desc: 'Water, non-perishable food, flashlight, batteries, radio.' },
        { title: 'Flooding Protocols', desc: 'Move to higher ground, avoid walking through floodwaters.' }
    ];
    return (
        <div className="p-6 text-white min-h-screen bg-black font-mono">
            <h2 className="text-3xl font-bold mb-8 uppercase tracking-tighter border-b-2 border-yellow-500 pb-2">Offline Survival Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {guides.map(g => (
                    <div key={g.title} className="bg-zinc-900 p-6 rounded-lg border border-zinc-700 hover:border-yellow-500 transition-colors">
                        <h3 className="text-xl font-bold text-yellow-500 mb-2 uppercase">{g.title}</h3>
                        <p className="text-gray-300 text-sm">{g.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
