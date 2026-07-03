import { MdStar } from "react-icons/md";

const DriverRating = () => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">

      <h2 className="text-xl font-bold mb-6">
        Driver Rating
      </h2>

      <div className="text-center">

        <div className="flex justify-center text-yellow-500 text-3xl">

          <MdStar />
          <MdStar />
          <MdStar />
          <MdStar />
          <MdStar />

        </div>

        <h1 className="text-5xl font-bold mt-4">
          4.8
        </h1>

        <p className="text-gray-500 mt-2">
          Based on 125 Reviews
        </p>

        <div className="mt-6 bg-green-100 rounded-xl py-3">

          <span className="font-semibold text-green-700">
            Excellent Driver Performance
          </span>

        </div>

      </div>

    </div>
  );
};

export default DriverRating;