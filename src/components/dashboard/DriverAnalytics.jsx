/**
 * ---------------------------------------------------------
 * Component : DriverAnalytics
 * Project : Ambulance Dispatch System
 * ---------------------------------------------------------
 */

import {
  MdCheckCircle,
  MdAccessTime,
  MdTrendingUp,
  MdStar,
} from "react-icons/md";

const analytics = [
  {
    title: "Completed",
    value: "10",
    icon: <MdCheckCircle className="text-green-600" size={30} />,
  },
  {
    title: "Pending",
    value: "02",
    icon: <MdAccessTime className="text-orange-500" size={30} />,
  },
  {
    title: "Distance Covered",
    value: "248 KM",
    icon: <MdTrendingUp className="text-purple-600" size={30} />,
  },
  {
    title: "Driver Rating",
    value: "4.8 ⭐",
    icon: <MdStar className="text-yellow-500" size={30} />,
  },
];

const DriverAnalytics = () => {
  return (
    <div className="grid grid-cols-4 gap-6">

      {analytics.map((item, index) => (

        <div
          key={index}
          className="bg-white rounded-2xl shadow-md p-6 h-40 flex flex-col justify-between hover:shadow-xl transition-all duration-300"
        >

          <div>

            {item.icon}

          </div>

          <div>

            <p className="text-gray-500 text-sm">

              {item.title}

            </p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">

              {item.value}

            </h2>

          </div>

        </div>

      ))}

    </div>
  );
};

export default DriverAnalytics;