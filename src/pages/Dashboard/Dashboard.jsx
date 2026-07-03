/**
 * ---------------------------------------------------------
 * Page : Driver Dashboard
 * Project : Ambulance Dispatch System
 * Module : Driver Frontend
 * ---------------------------------------------------------
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import StatusCard from "../../components/dashboard/StatusCard";
import DriverAnalytics from "../../components/dashboard/DriverAnalytics";
import DriverStats from "../../components/dashboard/DriverStats";
import DriverHealth from "../../components/dashboard/DriverHealth";
import EmergencyCard from "../../components/dashboard/EmergencyCard";
import OnlineStatusCard from "../../components/dashboard/OnlineStatusCard";
import RecentTrips from "../../components/dashboard/RecentTrips";

import {
  MdLocationOn,
  MdEmergency,
  MdBatteryFull,
  MdWifi,
} from "react-icons/md";

const Dashboard = () => {

  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  return (

    <div className="flex min-h-screen bg-slate-100">

      <Sidebar
  isOpen={isOpen}
  toggleSidebar={() => setIsOpen(!isOpen)}
/>

      <div className="flex-1 overflow-hidden p-6">

     <Navbar />

        <main className="pt-6 space-y-6">

          {/* Heading */}

          <div className="flex justify-between items-center mt-6 mb-6">

            <div>

              <h1 className="text-3xl font-bold text-slate-800">

                Welcome Back 👋

              </h1>

              <p className="text-slate-500 mt-1">

                Smart Ambulance Driver Dashboard

              </p>

            </div>

            <button className="bg-red-600 hover:bg-red-700 transition text-white px-6 py-3 rounded-xl shadow-lg font-semibold">

              🚨 SOS

            </button>

          </div>

          {/* Status */}

          <StatusCard />

          {/* Analytics */}

          <div className="mt-6">

            <DriverAnalytics />

          </div>

          {/* Driver */}

          <div className="grid grid-cols-3 gap-6 mt-6">

            <div className="col-span-2">

              <DriverStats />

            </div>

            <DriverHealth />

          </div>

          {/* Emergency */}

          <div className="grid grid-cols-3 gap-6 mt-6">

            <div className="col-span-2">

              <EmergencyCard />

            </div>

            <OnlineStatusCard />

          </div>

          {/* Smart Status */}

          <div className="grid grid-cols-4 gap-5 mt-6">

            <InfoCard
              icon={<MdBatteryFull className="text-green-600" size={30} />}
              title="Battery"
              value="86%"
            />

            <InfoCard
              icon={<MdWifi className="text-blue-600" size={30} />}
              title="Network"
              value="Connected"
            />

            <InfoCard
              icon={<MdEmergency className="text-red-600" size={30} />}
              title="Pending Sync"
              value="0"
            />

            <InfoCard
              icon={<MdLocationOn className="text-purple-600" size={30} />}
              title="Current Zone"
              value="Dwarka"
            />

          </div>

          {/* Navigation Card */}

          <div className="bg-white rounded-2xl shadow-md mt-6 p-8">

            <div className="flex justify-between items-center">

              <div>

                <h2 className="text-2xl font-bold text-slate-800">

                  Live Navigation

                </h2>

                <p className="text-slate-500 mt-2">

                  Track driver location, patient pickup and hospital route in real time.

                </p>

              </div>

              <button
                onClick={() => navigate("/navigation")}
                className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-xl font-semibold"
              >

                Open Navigation

              </button>

            </div>

            <div className="mt-8 h-[260px] rounded-2xl bg-slate-100 flex flex-col items-center justify-center">

              <div className="text-6xl">

                🗺️

              </div>

              <h2 className="text-2xl font-bold mt-4">

                Live GPS Map

              </h2>

              <p className="text-gray-500 mt-2">

                Click "Open Navigation" to access the real-time map.

              </p>

            </div>

          </div>

          {/* Recent Trips */}

          <div className="mt-6">

            <RecentTrips />

          </div>

        </main>

      </div>

    </div>

  );

};

const InfoCard = ({ icon, title, value }) => (

  <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all duration-300">

    {icon}

    <p className="text-sm text-gray-500 mt-4">

      {title}

    </p>

    <h2 className="text-2xl font-bold mt-2 text-slate-800">

      {value}

    </h2>

  </div>

);

export default Dashboard;