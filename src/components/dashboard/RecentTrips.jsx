import {
  MdCheckCircle,
  MdAccessTime,
  MdLocationOn,
} from "react-icons/md";

const trips = [
  {
    patient: "Rahul Sharma",
    hospital: "AIIMS Delhi",
    status: "Completed",
    time: "09:30 AM",
  },
  {
    patient: "Priya Singh",
    hospital: "Safdarjung Hospital",
    status: "Completed",
    time: "11:10 AM",
  },
  {
    patient: "Amit Verma",
    hospital: "RML Hospital",
    status: "Completed",
    time: "02:45 PM",
  },
];

const RecentTrips = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold text-slate-800">
          Recent Trips
        </h2>

        <button className="text-blue-600 font-semibold hover:underline">
          View All
        </button>

      </div>

      <div className="space-y-4">

        {trips.map((trip, index) => (

          <div
            key={index}
            className="flex justify-between items-center border rounded-xl p-4 hover:bg-slate-50 transition"
          >

            <div>

              <h3 className="font-semibold text-lg">
                {trip.patient}
              </h3>

              <p className="text-gray-500 flex items-center gap-2 mt-1">

                <MdLocationOn />

                {trip.hospital}

              </p>

            </div>

            <div className="text-right">

              <p className="flex items-center justify-end gap-2 text-green-600 font-semibold">

                <MdCheckCircle />

                {trip.status}

              </p>

              <p className="text-gray-500 flex items-center justify-end gap-2 mt-1">

                <MdAccessTime />

                {trip.time}

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default RecentTrips;