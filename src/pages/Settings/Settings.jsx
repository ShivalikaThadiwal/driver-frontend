/**
 * ---------------------------------------------------------
 * Page : Settings
 * Project : Ambulance Dispatch System
 * Module : Driver Frontend
 * ---------------------------------------------------------
 */

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  MdDarkMode,
  MdNotifications,
  MdLanguage,
  MdSecurity,
  MdLogout,
} from "react-icons/md";

const Settings = () => {
  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <main className="p-6">

          {/* Heading */}

          <div className="mb-6">

            <h1 className="text-3xl font-bold text-slate-800">
              Settings
            </h1>

            <p className="text-slate-500 mt-1">
              Manage your application preferences.
            </p>

          </div>

          <div className="space-y-5">

            {/* Dark Mode */}

            <div className="bg-white rounded-3xl shadow-lg p-5 flex items-center justify-between">

              <div className="flex items-center gap-4">

                <MdDarkMode size={28} className="text-indigo-600" />

                <div>

                  <h3 className="font-semibold">
                    Dark Mode
                  </h3>

                  <p className="text-sm text-slate-500">
                    Switch between light and dark theme
                  </p>

                </div>

              </div>

              <input type="checkbox" className="w-5 h-5" />

            </div>

            {/* Notifications */}

            <div className="bg-white rounded-3xl shadow-lg p-5 flex items-center justify-between">

              <div className="flex items-center gap-4">

                <MdNotifications size={28} className="text-blue-600" />

                <div>

                  <h3 className="font-semibold">
                    Notifications
                  </h3>

                  <p className="text-sm text-slate-500">
                    Enable push notifications
                  </p>

                </div>

              </div>

              <input type="checkbox" defaultChecked className="w-5 h-5" />

            </div>

            {/* Language */}

            <div className="bg-white rounded-3xl shadow-lg p-5 flex items-center justify-between">

              <div className="flex items-center gap-4">

                <MdLanguage size={28} className="text-green-600" />

                <div>

                  <h3 className="font-semibold">
                    Language
                  </h3>

                  <p className="text-sm text-slate-500">
                    English (Default)
                  </p>

                </div>

              </div>

              <button className="bg-blue-600 text-white px-4 py-2 rounded-xl">
                Change
              </button>

            </div>

            {/* Security */}

            <div className="bg-white rounded-3xl shadow-lg p-5 flex items-center justify-between">

              <div className="flex items-center gap-4">

                <MdSecurity size={28} className="text-red-500" />

                <div>

                  <h3 className="font-semibold">
                    Security
                  </h3>

                  <p className="text-sm text-slate-500">
                    Change your password
                  </p>

                </div>

              </div>

              <button className="bg-orange-500 text-white px-4 py-2 rounded-xl">
                Update
              </button>

            </div>

            {/* Logout */}

            <div className="bg-white rounded-3xl shadow-lg p-5 flex items-center justify-between">

              <div className="flex items-center gap-4">

                <MdLogout size={28} className="text-red-600" />

                <div>

                  <h3 className="font-semibold">
                    Logout
                  </h3>

                  <p className="text-sm text-slate-500">
                    Sign out from the application
                  </p>

                </div>

              </div>

              <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl">
                Logout
              </button>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
};

export default Settings;