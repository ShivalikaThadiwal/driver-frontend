import {
  MdBatteryFull,
  MdWifi,
  MdStar,
  MdDirectionsCar,
  MdAccessTime,
} from "react-icons/md";

const DriverHealth = () => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">

      <h2 className="text-xl font-bold mb-6">
        Driver Health
      </h2>

      <div className="space-y-5">

        <Item
          icon={<MdBatteryFull className="text-green-600" size={24}/>}
          title="Battery"
          value="86%"
        />

        <Item
          icon={<MdWifi className="text-blue-600" size={24}/>}
          title="Network"
          value="Connected"
        />

        <Item
          icon={<MdStar className="text-yellow-500" size={24}/>}
          title="Rating"
          value="4.8 / 5"
        />

        <Item
          icon={<MdDirectionsCar className="text-red-500" size={24}/>}
          title="Vehicle"
          value="ICU Ambulance"
        />

        <Item
          icon={<MdAccessTime className="text-purple-600" size={24}/>}
          title="Shift"
          value="09:00 AM - 06:00 PM"
        />

      </div>

    </div>
  );
};

const Item = ({ icon, title, value }) => (
  <div className="flex items-center justify-between border-b pb-3">

    <div className="flex items-center gap-3">

      {icon}

      <span>{title}</span>

    </div>

    <span className="font-semibold">
      {value}
    </span>

  </div>
);

export default DriverHealth;