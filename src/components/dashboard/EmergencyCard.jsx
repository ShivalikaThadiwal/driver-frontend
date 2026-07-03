/**
 * ---------------------------------------------------------
 * Component : EmergencyCard
 * Project : Ambulance Dispatch System
 * Description : Active Emergency Request
 * ---------------------------------------------------------
 */

import { useNavigate } from "react-router-dom";
import {
  MdLocationOn,
  MdAccessTime,
  MdPerson,
  MdPhone,
  MdLocalHospital,
} from "react-icons/md";

const EmergencyCard = () => {

  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 h-full">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold text-slate-800">
            Active Emergency
          </h2>

          <p className="text-gray-500 text-sm">
            High Priority Ambulance Request
          </p>

        </div>

        <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-semibold">
          CRITICAL
        </span>

      </div>

      {/* Details */}

      <div className="grid grid-cols-2 gap-5">

        <Item
          icon={<MdPerson className="text-blue-600" size={24} />}
          title="Patient"
          value="Rahul Sharma"
        />

        <Item
          icon={<MdPhone className="text-green-600" size={24} />}
          title="Contact"
          value="+91 9876543210"
        />

        <Item
          icon={<MdLocationOn className="text-red-600" size={24} />}
          title="Pickup"
          value="Dwarka Sector 10"
        />

        <Item
          icon={<MdLocalHospital className="text-purple-600" size={24} />}
          title="Hospital"
          value="AIIMS Delhi"
        />

        <Item
          icon={<MdAccessTime className="text-orange-500" size={24} />}
          title="ETA"
          value="08 Minutes"
        />

        <div className="bg-red-50 rounded-xl p-4">

          <p className="text-sm text-gray-500">
            Distance
          </p>

          <h3 className="text-xl font-bold text-red-600">
            2.8 KM
          </h3>

        </div>

      </div>

      {/* Buttons */}

      <div className="flex gap-4 mt-8">

        <button
          onClick={() => navigate("/navigation")}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Accept
        </button>

        <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition">
          Reject
        </button>

      </div>

    </div>
  );
};

const Item = ({ icon, title, value }) => (
  <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3">

    {icon}

    <div>

      <p className="text-xs text-gray-500">
        {title}
      </p>

      <h3 className="font-semibold">
        {value}
      </h3>

    </div>

  </div>
);

export default EmergencyCard;