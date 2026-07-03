/**
 * ---------------------------------------------------------
 * Component : DriverStats
 * Project : Ambulance Dispatch System
 *
 * Description:
 * Driver Performance Overview
 * ---------------------------------------------------------
 */

import { motion } from "framer-motion";
import {
  MdStar,
  MdRoute,
  MdAccessTime,
} from "react-icons/md";

const DriverStats = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="grid grid-cols-3 gap-5"
    >
      {/* Driver Rating */}

      <div className="bg-white rounded-3xl shadow-lg p-5 h-44 flex flex-col justify-between">

        <div className="flex items-center justify-between">

          <h3 className="text-gray-500 text-sm font-medium">
            Driver Rating
          </h3>

          <MdStar size={24} className="text-yellow-500" />

        </div>

        <h1 className="text-4xl font-bold text-yellow-500">
          4.9
        </h1>

        <p className="text-sm text-green-600 font-medium">
          Excellent Performance
        </p>

      </div>

      {/* Distance Covered */}

      <div className="bg-white rounded-3xl shadow-lg p-5 h-44 flex flex-col justify-between">

        <div className="flex items-center justify-between">

          <h3 className="text-gray-500 text-sm font-medium">
            Distance Covered
          </h3>

          <MdRoute size={24} className="text-blue-600" />

        </div>

        <h1 className="text-4xl font-bold text-blue-600">
          248 km
        </h1>

        <p className="text-sm text-gray-500">
          Covered Today
        </p>

      </div>

      {/* Duty Hours */}

      <div className="bg-white rounded-3xl shadow-lg p-5 h-44 flex flex-col justify-between">

        <div className="flex items-center justify-between">

          <h3 className="text-gray-500 text-sm font-medium">
            Duty Hours
          </h3>

          <MdAccessTime size={24} className="text-green-600" />

        </div>

        <h1 className="text-4xl font-bold text-green-600">
          09h
        </h1>

        <p className="text-sm text-gray-500">
          Shift: 09:00 AM - 06:00 PM
        </p>

      </div>

    </motion.div>
  );
};

export default DriverStats;