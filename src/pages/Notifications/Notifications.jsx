/**
 * ---------------------------------------------------------
 * Page : Notifications
 * Project : Ambulance Dispatch System
 * Module : Driver Frontend
 * ---------------------------------------------------------
 */

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  MdNotifications,
  MdLocalHospital,
  MdCheckCircle,
  MdWarning,
} from "react-icons/md";

const notifications = [
  {
    icon: <MdLocalHospital size={24} className="text-red-500" />,
    title: "New Emergency Request",
    message: "Patient assigned near Dwarka Sector 10.",
    time: "2 mins ago",
  },
  {
    icon: <MdCheckCircle size={24} className="text-green-600" />,
    title: "Trip Completed",
    message: "Trip #TR001 completed successfully.",
    time: "30 mins ago",
  },
  {
    icon: <MdWarning size={24} className="text-yellow-500" />,
    title: "Reminder",
    message: "Update your profile information.",
    time: "Today",
  },
];

const Notifications = () => {
  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <main className="p-6">

          {/* Heading */}

          <div className="mb-6">

            <h1 className="text-3xl font-bold text-slate-800">
              Notifications
            </h1>

            <p className="text-slate-500 mt-1">
              Stay updated with your latest activities.
            </p>

          </div>

          {/* Notification List */}

          <div className="space-y-4">

            {notifications.map((item, index) => (

              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-5 flex items-start gap-4 hover:shadow-xl transition"
              >

                <div className="bg-slate-100 p-3 rounded-2xl">

                  {item.icon}

                </div>

                <div className="flex-1">

                  <div className="flex justify-between items-center">

                    <h3 className="font-semibold text-lg">
                      {item.title}
                    </h3>

                    <span className="text-sm text-slate-500">
                      {item.time}
                    </span>

                  </div>

                  <p className="text-slate-500 mt-2">
                    {item.message}
                  </p>

                </div>

              </div>

            ))}

          </div>

          {/* Empty State */}

          <div className="bg-white rounded-3xl shadow-lg mt-6 p-10 text-center">

            <MdNotifications
              size={60}
              className="mx-auto text-blue-600"
            />

            <h2 className="text-2xl font-bold mt-4">
              You're All Caught Up
            </h2>

            <p className="text-slate-500 mt-2">
              No new notifications at the moment.
            </p>

          </div>

        </main>

      </div>

    </div>
  );
};

export default Notifications;