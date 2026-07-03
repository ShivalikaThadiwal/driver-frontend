/**
 * ---------------------------------------------------------
 * Page : Trip History
 * Project : Ambulance Dispatch System
 * Module : Driver Frontend
 * ---------------------------------------------------------
 */

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

const trips = [
  {
    id: "#TR001",
    patient: "Rahul Sharma",
    hospital: "AIIMS Delhi",
    date: "03 Jul 2026",
    distance: "12 km",
    status: "Completed",
  },
  {
    id: "#TR002",
    patient: "Priya Verma",
    hospital: "Safdarjung Hospital",
    date: "02 Jul 2026",
    distance: "9 km",
    status: "Completed",
  },
  {
    id: "#TR003",
    patient: "Amit Kumar",
    hospital: "RML Hospital",
    date: "01 Jul 2026",
    distance: "15 km",
    status: "Completed",
  },
  {
    id: "#TR004",
    patient: "Neha Singh",
    hospital: "Max Hospital",
    date: "30 Jun 2026",
    distance: "18 km",
    status: "Completed",
  },
];

const TripHistory = () => {
  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <main className="p-6">

          <div className="mb-6">

            <h1 className="text-3xl font-bold text-slate-800">
              Trip History
            </h1>

            <p className="text-slate-500 mt-1">
              View all completed ambulance trips.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

            <table className="w-full">

              <thead className="bg-blue-600 text-white">

                <tr>

                  <th className="p-4 text-left">Trip ID</th>

                  <th className="p-4 text-left">Patient</th>

                  <th className="p-4 text-left">Hospital</th>

                  <th className="p-4 text-left">Date</th>

                  <th className="p-4 text-left">Distance</th>

                  <th className="p-4 text-left">Status</th>

                </tr>

              </thead>

              <tbody>

                {trips.map((trip) => (

                  <tr
                    key={trip.id}
                    className="border-b hover:bg-slate-50"
                  >

                    <td className="p-4">{trip.id}</td>

                    <td className="p-4">{trip.patient}</td>

                    <td className="p-4">{trip.hospital}</td>

                    <td className="p-4">{trip.date}</td>

                    <td className="p-4">{trip.distance}</td>

                    <td className="p-4">

                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">

                        {trip.status}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </main>

      </div>

    </div>
  );
};

export default TripHistory;