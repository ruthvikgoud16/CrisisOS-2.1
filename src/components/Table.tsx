export default function IncidentsTable() {
  const incidents = [
    { id: 1, title: 'Wildfire', location: 'Zone A', severity: 'High', status: 'Active' },
    { id: 2, title: 'Flood', location: 'Zone B', severity: 'Critical', status: 'Active' },
  ];
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-6">Incidents</h2>
      <table className="w-full text-left bg-[#111827] rounded-lg">
        <thead className="border-b border-gray-700">
          <tr>
            <th className="p-4">ID</th>
            <th className="p-4">Title</th>
            <th className="p-4">Location</th>
            <th className="p-4">Severity</th>
            <th className="p-4">Status</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((i) => (
            <tr key={i.id} className="border-b border-gray-800">
              <td className="p-4">{i.id}</td>
              <td className="p-4">{i.title}</td>
              <td className="p-4">{i.location}</td>
              <td className="p-4">{i.severity}</td>
              <td className="p-4">{i.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
