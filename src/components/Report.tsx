import React, { useState } from 'react';
import TriageAnalysis from './TriageAnalysis';
import VoiceRecorder from './VoiceRecorder';

export default function Report() {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [formData, setFormData] = useState({ title: '', location: '', severity: 'Medium', people: 0, description: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAnalysis(null);
    
    setTimeout(async () => {
      try {
        const response = await fetch('/api/triage', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: `Title: ${formData.title}, Location: ${formData.location}, Severity: ${formData.severity}, People Affected: ${formData.people}, Description: ${formData.description}` })
        });
        const data = await response.json();
        
        if (!response.ok) {
           throw new Error(data.error || 'Failed to analyze incident');
        }

        if (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) {
            const analysisContent = JSON.parse(data.choices[0].message.content);
            setAnalysis(analysisContent);
        } else {
            throw new Error('Invalid response structure from AI');
        }
      } catch (error) {
        console.error("Analysis failed:", error);
        alert(error instanceof Error ? error.message : "Analysis failed");
      } finally {
        setLoading(false);
      }
    }, 2000);
  };

  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-6">Report Incident</h2>
      <form onSubmit={handleSubmit} className="bg-[#111827] p-6 rounded-lg flex flex-col gap-4 max-w-lg">
        <input placeholder="Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="p-3 bg-gray-900 rounded border border-gray-700" />
        <input placeholder="Location" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="p-3 bg-gray-900 rounded border border-gray-700" />
        <select value={formData.severity} onChange={e => setFormData({...formData, severity: e.target.value})} className="p-3 bg-gray-900 rounded border border-gray-700">
          <option>Critical</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <input type="number" placeholder="People Affected" value={formData.people} onChange={e => setFormData({...formData, people: parseInt(e.target.value)})} className="p-3 bg-gray-900 rounded border border-gray-700" />
        <div className="flex gap-2">
          <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="flex-1 p-3 bg-gray-900 rounded border border-gray-700" />
          <VoiceRecorder onResult={(text) => setFormData({...formData, description: formData.description + ' ' + text})} />
        </div>
        <button type="submit" onClick={() => { if (navigator.vibrate) navigator.vibrate(50); }} className="p-3 bg-blue-600 rounded text-white font-bold hover:bg-blue-700">Submit Incident</button>
      </form>
      
      {loading && <div className="mt-6 flex items-center gap-2 text-blue-500"><div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div> Analyzing incident...</div>}
      {analysis && <TriageAnalysis analysis={analysis} />}
    </div>
  );
}
