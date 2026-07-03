/**
 * ---------------------------------------------------------
 * Page : Emergency Request
 * Project : Ambulance Dispatch System
 * Module : Driver Frontend
 * ---------------------------------------------------------
 */

import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  MdLocationOn,
  MdAccessTime,
  MdLocalHospital,
  MdPhone,
  MdPerson,
  MdBloodtype,
  MdStraighten,
  MdEmergency,
} from "react-icons/md";

const EmergencyRequest = () => {

  const navigate = useNavigate();

  const handleAccept = () => {
    navigate("/navigation");
  };

  const handleReject = () => {
    alert("Emergency Request Rejected");
  };

  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <main className="p-6">

          {/* Heading */}

          <div className="mb-6">

            <h1 className="text-3xl font-bold text-slate-800">
              Emergency Dispatch
            </h1>

            <p className="text-slate-500 mt-1">
              Review the emergency request before accepting.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">

            {/* Header */}

            <div className="flex justify-between items-center mb-8">

              <div>

                <span className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  🚨 CRITICAL
                </span>

                <h2 className="text-3xl font-bold mt-4">
                  Emergency #ADS-1025
                </h2>

              </div>

              <div className="text-right">

                <p className="text-gray-500">
                  Priority
                </p>

                <h2 className="text-2xl font-bold text-red-600">
                  LEVEL 1
                </h2>

              </div>

            </div>

            {/* Information */}

            <div className="grid grid-cols-2 gap-6">

              <Info
                icon={<MdPerson className="text-blue-600" size={28} />}
                title="Patient Name"
                value="Rahul Sharma"
              />

              <Info
                icon={<MdStraighten className="text-green-600" size={28} />}
                title="Age"
                value="35 Years"
              />

              <Info
                icon={<MdBloodtype className="text-red-600" size={28} />}
                title="Blood Group"
                value="B+"
              />

              <Info
                icon={<MdEmergency className="text-orange-500" size={28} />}
                title="Severity"
                value="Critical"
              />

              <Info
                icon={<MdLocationOn className="text-pink-600" size={28} />}
                title="Pickup Location"
                value="Dwarka Sector 10"
              />

              <Info
                icon={<MdLocalHospital className="text-blue-700" size={28} />}
                title="Hospital"
                value="AIIMS Delhi"
              />

              <Info
                icon={<MdPhone className="text-green-600" size={28} />}
                title="Contact"
                value="+91 9876543210"
              />

              <Info
                icon={<MdAccessTime className="text-yellow-600" size={28} />}
                title="ETA"
                value="08 Minutes"
              />

            </div>

            {/* Distance */}

            <div className="mt-8 bg-blue-50 rounded-2xl p-5 flex justify-between items-center">

              <div>

                <h3 className="font-semibold text-blue-700">
                  Distance
                </h3>

                <p className="text-gray-600">
                  2.8 KM from current location
                </p>

              </div>

              <div>

                <h3 className="font-semibold text-blue-700">
                  Estimated Time
                </h3>

                <p className="text-gray-600">
                  08 Minutes
                </p>

              </div>

            </div>

            {/* Buttons */}

            <div className="flex gap-5 mt-10">

              <button
                onClick={handleAccept}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold transition"
              >
                Accept & Start Navigation
              </button>

              <button
                onClick={handleReject}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-semibold transition"
              >
                Reject Request
              </button>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
};

const Info = ({ icon, title, value }) => (
  <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-4">

    {icon}

    <div>

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h3 className="font-semibold">
        {value}
      </h3>

    </div>

  </div>
);

export default EmergencyRequest;