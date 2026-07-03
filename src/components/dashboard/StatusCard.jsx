/**
 * ---------------------------------------------------------
 * Component : StatusCard
 * Project : Ambulance Dispatch System
 *
 * Description:
 * Dashboard Statistics Cards
 * ---------------------------------------------------------
 */

import {
  MdLocalHospital,
  MdDirectionsCar,
  MdCheckCircle,
  MdAccessTime,
} from "react-icons/md";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Active Emergency",
    value: "03",
    icon: <MdLocalHospital size={28} />,
    bg: "bg-red-500",
  },
  {
    title: "Today's Trips",
    value: "12",
    icon: <MdDirectionsCar size={28} />,
    bg: "bg-blue-600",
  },
  {
    title: "Completed Trips",
    value: "154",
    icon: <MdCheckCircle size={28} />,
    bg: "bg-green-600",
  },
  {
    title: "Average ETA",
    value: "08 min",
    icon: <MdAccessTime size={28} />,
    bg: "bg-orange-500",
  },
];

const StatusCard = () => {
  return (
    <div className="grid grid-cols-4 gap-5">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-3xl shadow-lg p-5 h-48 flex flex-col justify-between"
        >
          <div
            className={`${card.bg} w-14 h-14 rounded-2xl flex items-center justify-center text-white`}
          >
            {card.icon}
          </div>

          <div>
            <h3 className="text-gray-500 text-sm font-medium mt-2">
              {card.title}
            </h3>

            <h1 className="text-3xl font-bold text-slate-800 mt-1">
              {card.value}
            </h1>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatusCard;