/**
 * ---------------------------------------------------------
 * Page : Trip Status
 * Project : Ambulance Dispatch System
 * Module : Driver Frontend
 * ---------------------------------------------------------
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  MdCheckCircle,
  MdRadioButtonUnchecked,
  MdDirectionsCar,
  MdLocationOn,
  MdLocalHospital,
  MdPerson,
} from "react-icons/md";

const TripStatus = () => {

  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const steps = [
    "Emergency Accepted",
    "Reached Patient",
    "Patient Picked Up",
    "Reached Hospital",
    "Trip Completed",
  ];

  const nextStep = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      navigate("/trip-history");
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <main className="p-6">

          {/* Heading */}

          <div className="mb-6">

            <h1 className="text-3xl font-bold">
              Live Trip Status
            </h1>

            <p className="text-slate-500">
              Track the current emergency trip.
            </p>

          </div>

          {/* Patient Card */}

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <div className="grid grid-cols-3 gap-6">

              <Info
                icon={<MdPerson size={28} className="text-blue-600" />}
                title="Patient"
                value="Rahul Sharma"
              />

              <Info
                icon={<MdLocationOn size={28} className="text-red-600" />}
                title="Pickup"
                value="Dwarka Sector 10"
              />

              <Info
                icon={<MdLocalHospital size={28} className="text-green-600" />}
                title="Hospital"
                value="AIIMS Delhi"
              />

            </div>

          </div>

          {/* Timeline */}

          <div className="bg-white rounded-3xl shadow-lg mt-6 p-8">

            <h2 className="text-2xl font-bold mb-8">

              Trip Progress

            </h2>

            <div className="space-y-6">

              {steps.map((item, index) => (

                <div
                  key={index}
                  className="flex items-center gap-4"
                >

                  {index + 1 <= step ? (

                    <MdCheckCircle
                      size={28}
                      className="text-green-600"
                    />

                  ) : (

                    <MdRadioButtonUnchecked
                      size={28}
                      className="text-gray-400"
                    />

                  )}

                  <span
                    className={`text-lg ${
                      index + 1 <= step
                        ? "font-semibold text-green-700"
                        : "text-gray-500"
                    }`}
                  >
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* Live Status */}

          <div className="grid grid-cols-2 gap-6 mt-6">

            <div className="bg-white rounded-3xl shadow-lg p-6">

              <h3 className="text-lg font-bold">
                Current Status
              </h3>

              <h1 className="text-3xl font-bold text-blue-600 mt-3">
                {steps[step - 1]}
              </h1>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">

              <h3 className="text-lg font-bold">
                Estimated Arrival
              </h3>

              <h1 className="text-3xl font-bold text-orange-500 mt-3">
                08 Minutes
              </h1>

            </div>

          </div>

          {/* Button */}

          <div className="flex justify-end mt-8">

            <button
              onClick={nextStep}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl flex items-center gap-3 font-semibold"
            >

              <MdDirectionsCar size={24} />

              {step === 5 ? "View Trip History" : "Next Step"}

            </button>

          </div>

        </main>

      </div>

    </div>
  );
};

const Info = ({ icon, title, value }) => (
  <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5">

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

export default TripStatus;