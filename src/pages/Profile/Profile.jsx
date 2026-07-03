/**
 * ---------------------------------------------------------
 * Page : Profile
 * Project : Ambulance Dispatch System
 * Module : Driver Frontend
 * ---------------------------------------------------------
 */

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  MdPerson,
  MdPhone,
  MdEmail,
  MdDirectionsCar,
  MdBadge,
} from "react-icons/md";

const Profile = () => {
  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <main className="p-6">

          {/* Heading */}

          <div className="mb-6">

            <h1 className="text-3xl font-bold text-slate-800">
              Driver Profile
            </h1>

            <p className="text-slate-500 mt-1">
              Manage your personal information.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <div className="flex items-center gap-6 mb-8">

              <div className="w-28 h-28 rounded-full bg-blue-100 flex items-center justify-center">

                <MdPerson size={70} className="text-blue-600" />

              </div>

              <div>

                <h2 className="text-3xl font-bold">
                  Rahul Sharma
                </h2>

                <p className="text-slate-500 mt-2">
                  Ambulance Driver
                </p>

              </div>

            </div>

            <div className="grid grid-cols-2 gap-6">

              <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5">

                <MdPhone size={26} className="text-green-600" />

                <div>

                  <p className="text-sm text-slate-500">
                    Mobile
                  </p>

                  <h3 className="font-semibold">
                    +91 9876543210
                  </h3>

                </div>

              </div>

              <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5">

                <MdEmail size={26} className="text-red-500" />

                <div>

                  <p className="text-sm text-slate-500">
                    Email
                  </p>

                  <h3 className="font-semibold">
                    driver@gmail.com
                  </h3>

                </div>

              </div>

              <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5">

                <MdDirectionsCar size={26} className="text-blue-600" />

                <div>

                  <p className="text-sm text-slate-500">
                    Ambulance Number
                  </p>

                  <h3 className="font-semibold">
                    DL-01-AB-1234
                  </h3>

                </div>

              </div>

              <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5">

                <MdBadge size={26} className="text-orange-500" />

                <div>

                  <p className="text-sm text-slate-500">
                    Driver ID
                  </p>

                  <h3 className="font-semibold">
                    ADS-2026-001
                  </h3>

                </div>

              </div>

            </div>

            <div className="mt-8 flex justify-end">

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold">
                Edit Profile
              </button>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
};

export default Profile;