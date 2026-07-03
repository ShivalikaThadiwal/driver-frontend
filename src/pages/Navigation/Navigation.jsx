import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

import {
  MdLocationOn,
  MdLocalHospital,
  MdAccessTime,
  MdDirectionsCar,
  MdArrowBack,
} from "react-icons/md";

const driverPosition = [28.5921, 77.0460];
const patientPosition = [28.5946, 77.0480];
const hospitalPosition = [28.5672, 77.2100];

const driverIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
});

const patientIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
});

const hospitalIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
});

const Navigation = () => {

  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);

  return (

    <div className="flex min-h-screen bg-slate-100">

      <Sidebar isOpen={isOpen} />

      <div className="flex-1 overflow-auto">

        <Navbar
          toggleSidebar={() => setIsOpen(!isOpen)}
        />

        <main className="px-5 pb-6">

          {/* Heading */}

          <div className="flex justify-between items-center mt-6 mb-6">

            <div>

              <h1 className="text-3xl font-bold text-slate-800">

                Live Navigation

              </h1>

              <p className="text-slate-500 mt-1">

                Navigate to patient and hospital in real time.

              </p>

            </div>

            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-3 rounded-xl font-semibold"
            >

              <MdArrowBack />

              Dashboard

            </button>

          </div>

          {/* Info Cards */}

          <div className="grid grid-cols-4 gap-5">

            <Card
              icon={<MdLocationOn className="text-red-500" size={30} />}
              title="Current Location"
              value="Dwarka Sector 12"
            />

            <Card
              icon={<MdDirectionsCar className="text-blue-600" size={30} />}
              title="Distance"
              value="2.8 KM"
            />

            <Card
              icon={<MdAccessTime className="text-orange-500" size={30} />}
              title="ETA"
              value="08 Minutes"
            />

            <Card
              icon={<MdLocalHospital className="text-green-600" size={30} />}
              title="Hospital"
              value="AIIMS Delhi"
            />

          </div>

          {/* Map */}

          <div className="bg-white rounded-2xl shadow-md mt-6 p-6">

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-bold text-slate-800">

                Live Ambulance Tracking

              </h2>

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl">

                Refresh

              </button>

            </div>

            <MapContainer
              center={driverPosition}
              zoom={13}
              style={{
                height: "600px",
                width: "100%",
                borderRadius: "18px",
              }}
            >

              <TileLayer
                attribution="OpenStreetMap"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker
                position={driverPosition}
                icon={driverIcon}
              >

                <Popup>

                  🚑 Driver Location

                </Popup>

              </Marker>

              <Marker
                position={patientPosition}
                icon={patientIcon}
              >

                <Popup>

                  📍 Patient Location

                </Popup>

              </Marker>

              <Marker
                position={hospitalPosition}
                icon={hospitalIcon}
              >

                <Popup>

                  🏥 AIIMS Delhi

                </Popup>

              </Marker>

            </MapContainer>

          </div>

        </main>

      </div>

    </div>

  );
};

const Card = ({ icon, title, value }) => (

  <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition">

    {icon}

    <p className="text-sm text-gray-500 mt-4">

      {title}

    </p>

    <h2 className="text-2xl font-bold mt-2">

      {value}

    </h2>

  </div>

);

export default Navigation;