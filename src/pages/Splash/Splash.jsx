/**
 * ---------------------------------------------------------
 * Page: Splash
 * Module: Authentication
 * Project: Ambulance Dispatch System
 *
 * Description:
 * Splash screen displayed when the application starts.
 * It automatically redirects the driver to the login page.
 * ---------------------------------------------------------
 */

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="text-center">
        <div className="text-6xl mb-4">🚑</div>

        <h1 className="text-4xl font-bold text-blue-700">
          Ambulance Dispatch System
        </h1>

        <p className="mt-3 text-gray-600 text-lg">
          Driver Frontend
        </p>

        <div className="mt-8">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    </div>
  );
};

export default Splash;