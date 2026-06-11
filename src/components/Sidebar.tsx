import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, AlertTriangle, Map as MapIcon, ClipboardList, BookOpen, User, Users, Zap } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'SOS Trigger', path: '/sos', icon: Zap },
    { name: 'Incidents', path: '/incidents', icon: AlertTriangle },
    { name: 'Map', path: '/map', icon: MapIcon },
    { name: 'Report', path: '/report', icon: ClipboardList },
    { name: 'Guides', path: '/guides', icon: BookOpen },
    { name: 'Volunteer', path: '/volunteer', icon: Users },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <div className="w-64 bg-[#000000] h-screen p-6 flex flex-col gap-6 border-r border-[#333333]">
      <h1 className="text-2xl font-bold text-[#FFCC00]">CrisisOS</h1>
      <nav className="flex flex-col gap-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 p-3 rounded-lg ${isActive ? 'bg-[#FFCC00] text-black font-bold' : 'text-gray-400 hover:bg-[#333333]'}`}
            >
              <Icon size={20} />
              {link.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
