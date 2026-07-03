/**
 * ---------------------------------------------------------
 * Component : Sidebar
 * Project   : Ambulance Dispatch System
 * Module    : Driver Frontend
 * ---------------------------------------------------------
 */

import { NavLink, useNavigate } from "react-router-dom";

import {
  MdDashboard,
  MdEmergency,
  MdHistory,
  MdNotifications,
  MdPerson,
  MdSettings,
  MdLogout,
  MdNavigation,
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
} from "react-icons/md";

const menuItems = [
  {
    title: "Dashboard",
    icon: <MdDashboard size={20} />,
    path: "/dashboard",
  },
  {
    title: "Emergency",
    icon: <MdEmergency size={20} />,
    path: "/emergency-request",
  },
  {
    title: "Navigation",
    icon: <MdNavigation size={20} />,
    path: "/navigation",
  },
  {
    title: "Trip History",
    icon: <MdHistory size={20} />,
    path: "/trip-history",
  },
  {
    title: "Notifications",
    icon: <MdNotifications size={20} />,
    path: "/notifications",
  },
  {
    title: "Profile",
    icon: <MdPerson size={20} />,
    path: "/profile",
  },
  {
    title: "Settings",
    icon: <MdSettings size={20} />,
    path: "/settings",
  },
];

const Sidebar = ({
  isOpen = true,
  toggleSidebar,
}) => {

  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (

    <aside
      className={`bg-gradient-to-b from-blue-700 via-blue-800 to-blue-900 text-white min-h-screen shadow-2xl flex flex-col transition-all duration-300 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >

      {/* Header */}

      <div className="relative border-b border-blue-600 pt-8 pb-6 px-6">

        <div
          className={`flex items-center ${
            isOpen ? "justify-between" : "justify-center"
          }`}
        >

          <div className="flex items-center gap-3">

            <span className="text-3xl">
              🚑
            </span>

            {isOpen && (

              <div>

                <h1 className="text-2xl font-bold">
                  ADS
                </h1>

                <p className="text-sm text-blue-200">
                  Driver Portal
                </p>

              </div>

            )}

          </div>

          {isOpen && (

            <button
              onClick={toggleSidebar}
              className="text-2xl hover:text-blue-200 transition"
            >
              <MdKeyboardDoubleArrowLeft />
            </button>

          )}

        </div>

        {!isOpen && (

          <button
            onClick={toggleSidebar}
            className="absolute left-1/2 -translate-x-1/2 top-16 text-2xl hover:text-blue-200 transition"
          >
            <MdKeyboardDoubleArrowRight />
          </button>

        )}

      </div>

      {/* Navigation */}

      <nav className="flex-1 mt-10 px-5 space-y-4">
                {menuItems.map((item) => (

          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center ${
                isOpen
                  ? "justify-start px-6"
                  : "justify-center"
              } h-14 rounded-2xl transition-all duration-300 ${
                isActive
                  ? "bg-white text-blue-700 font-semibold shadow-lg"
                  : "text-blue-100 hover:bg-blue-600 hover:text-white"
              }`
            }
          >

            {item.icon}

            {isOpen && (

              <span className="ml-4 text-[15px] font-medium">

                {item.title}

              </span>

            )}

          </NavLink>

        ))}

      </nav>

      {/* Footer */}

      {isOpen && (

        <div className="px-6 pb-5">

          <div className="border-t border-blue-500 pt-5">

            <p className="text-sm text-blue-100 font-semibold">

              🛡️ Stay Safe, Save Lives

            </p>

          </div>

        </div>

      )}

      {/* Logout */}

      <div className="px-5 pb-5">

        <button
          onClick={handleLogout}
          className={`w-full flex items-center ${
            isOpen
              ? "justify-center gap-3"
              : "justify-center"
          } bg-red-500 hover:bg-red-600 transition-all duration-300 rounded-2xl py-3 shadow-md`}
        >

          <MdLogout size={20} />

          {isOpen && (

            <span className="font-medium">

              Logout

            </span>

          )}

        </button>

      </div>

    </aside>

  );

};

export default Sidebar;