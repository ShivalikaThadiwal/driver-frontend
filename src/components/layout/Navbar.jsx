/**
 * ---------------------------------------------------------
 * Component : Navbar
 * Project   : Ambulance Dispatch System
 * Module    : Driver Frontend
 * ---------------------------------------------------------
 */

import {
  MdNotifications,
  MdAccountCircle,
  MdCircle,
} from "react-icons/md";

const Navbar = () => {
  return (
    <header className="bg-white border border-slate-200 shadow-md rounded-3xl px-8 h-20 flex items-center justify-between">

      {/* Left */}

      <div>

        <h1 className="text-3xl font-bold text-slate-800">

          Driver Dashboard

        </h1>

        <p className="text-sm text-slate-500 mt-1">

          Welcome back, Driver 👋

        </p>

      </div>

      {/* Right */}

      <div className="flex items-center gap-6">

        {/* Online */}

        <div className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full">

          <MdCircle className="text-green-500 text-[10px]" />

          <span className="text-green-700 text-sm font-semibold">

            Online

          </span>

        </div>

        {/* Notification */}

        <button className="relative">

          <MdNotifications
            size={26}
            className="text-slate-700"
          />

          <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center">

            3

          </span>

        </button>

        {/* Driver */}

        <div className="flex items-center gap-3">

          <MdAccountCircle
            size={44}
            className="text-blue-600"
          />

          <div>

            <h3 className="font-semibold text-slate-800">

              Driver

            </h3>

            <p className="text-xs text-slate-500">

              Ambulance Driver

            </p>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Navbar;