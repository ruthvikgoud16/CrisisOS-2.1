import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, AlertTriangle, Map as MapIcon, ClipboardList, BookOpen, User, Users, Zap } from 'lucide-react';

export default function BottomNav() {
  const location = useLocation();
  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'SOS', path: '/sos', icon: Zap },
    { name: 'Incidents', path: '/incidents', icon: AlertTriangle },
    { name: 'Map', path: '/map', icon: MapIcon },
    { name: 'Report', path: '/report', icon: ClipboardList },
    { name: 'Guides', path: '/guides', icon: BookOpen },
    { name: 'Volunteer', path: '/volunteer', icon: Users },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#000000] border-t border-[#333333] p-2 flex justify-around items-center">
      {links.map((link) => {
        const Icon = link.icon;
        const isActive = location.pathname === link.path;
        return (
          <Link key={link.name} to={link.path} className={`flex flex-col items-center gap-1 p-2 ${isActive ? 'text-[#FFCC00]' : 'text-gray-500'}`}>
            <Icon size={20} />
            <span className="text-[10px]">{link.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
