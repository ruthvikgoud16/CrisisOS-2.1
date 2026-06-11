export default function TriageAnalysis({ analysis }: { analysis: any }) {
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'Critical': return 'text-red-500';
      case 'High': return 'text-amber-500';
      case 'Medium': return 'text-blue-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="mt-6 p-6 bg-[#111827] rounded-lg border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">AI Triage Analysis</h3>
        <span className="bg-blue-600/20 text-blue-500 text-xs px-2 py-1 rounded-full animate-pulse">AI Analyzed</span>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span>Severity Score</span>
          <span>{analysis.severity_score}/100</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${analysis.severity_score}%` }}></div>
        </div>
      </div>

      <p className="mb-2">Urgency: <span className={`font-bold ${getUrgencyColor(analysis.urgency)}`}>{analysis.urgency}</span></p>
      <p className="mb-4 text-gray-300">Recommended Action: {analysis.recommended_action}</p>
      
      <div className="flex flex-wrap gap-2">
        {analysis.resources_needed.map((res: string) => (
          <span key={res} className="bg-gray-800 text-gray-300 px-3 py-1 rounded text-sm">{res}</span>
        ))}
      </div>
    </div>
  );
}
