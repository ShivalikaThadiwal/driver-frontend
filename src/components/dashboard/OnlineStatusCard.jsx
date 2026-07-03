/**
 * ---------------------------------------------------------
 * Component : OnlineStatusCard
 * Project : Ambulance Dispatch System
 *
 * Description:
 * Driver Live Status
 * ---------------------------------------------------------
 */

import { useState } from "react";
import {
  MdWifi,
  MdBatteryFull,
  MdDirectionsCar,
  MdSync,
} from "react-icons/md";

const OnlineStatusCard = () => {

  const [online, setOnline] = useState(true);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">

      {/* Heading */}

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-xl font-bold text-slate-800">
            Driver Status
          </h2>

          <p className="text-sm text-slate-500">
            Live Driver Information
          </p>

        </div>

        {/* Toggle */}

        <button
          onClick={() => setOnline(!online)}
          className={`px-5 py-2 rounded-full text-white font-semibold transition ${
            online
              ? "bg-green-600"
              : "bg-gray-500"
          }`}
        >
          {online ? "Online" : "Offline"}
        </button>

      </div>

      {/* Driver Info */}

      <div className="mt-8 space-y-5">

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <MdDirectionsCar
              size={24}
              className="text-blue-600"
            />

            <span>Vehicle</span>

          </div>

          <span className="font-semibold">
            ICU Ambulance
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <MdBatteryFull
              size={24}
              className="text-green-600"
            />

            <span>Battery</span>

          </div>

          <span className="font-semibold text-green-600">
            86%
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <MdWifi
              size={24}
              className={`${
                online
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            />

            <span>Network</span>

          </div>

          <span
            className={`font-semibold ${
              online
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {online ? "Connected" : "Offline"}
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <MdSync
              size={24}
              className="text-orange-500"
            />

            <span>Pending Sync</span>

          </div>

          <span className="font-semibold">
            0 Updates
          </span>

        </div>

      </div>

      {/* Offline Alert */}

      {!online && (

        <div className="mt-8 rounded-2xl bg-red-100 p-4">

          <h3 className="font-bold text-red-700">
            Offline Mode Enabled
          </h3>

          <p className="text-sm text-red-600 mt-2">
            Driver updates will be stored locally and
            automatically synced when internet is restored.
          </p>

        </div>

      )}

    </div>
  );
};

export default OnlineStatusCard;