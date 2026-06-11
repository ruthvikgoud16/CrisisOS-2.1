/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Report from './components/Report';
import IncidentMap from './components/Map';
import IncidentsTable from './components/Table';
import DistressBeacon from './components/DistressBeacon';
import Guides from './components/Guides';
import VolunteerRegistry from './components/Volunteer';
import Profile from './components/Profile';
import OfflineAI from './components/OfflineAI';
import BottomNav from './components/BottomNav';
import AlertListener from './components/AlertListener';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      <Routes location={location}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/report" element={<Report />} />
        <Route path="/map" element={<IncidentMap />} />
        <Route path="/incidents" element={<IncidentsTable />} />
        <Route path="/sos" element={<DistressBeacon />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/volunteer" element={<VolunteerRegistry />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </motion.div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={
          <div className="flex flex-col min-h-screen bg-[#000000] text-white">
            <div className="flex-1 pb-32">
              <AnimatedRoutes />
            </div>
            <OfflineAI />
            <BottomNav />
            <AlertListener />
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}
