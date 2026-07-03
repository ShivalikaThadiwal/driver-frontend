/**
 * ---------------------------------------------------------
 * Page: Login
 * Module: Authentication
 * Project: Ambulance Dispatch System
 *
 * Description:
 * Driver Login Page
 * ---------------------------------------------------------
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary Login
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex overflow-hidden bg-slate-100">

      {/* Left Section */}

      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 items-center justify-center px-16">

        <div className="text-center text-white">

          <div className="text-[120px]">
            🚑
          </div>

          <h1 className="mt-6 text-6xl font-extrabold leading-tight">
            Ambulance
            <br />
            Dispatch System
          </h1>

          <p className="mt-6 text-xl text-blue-100 leading-9">
            Smart Emergency Response
            <br />
            Driver Management Portal
          </p>

        </div>

      </div>

      {/* Right Section */}

      <div className="flex w-full lg:w-1/2 items-center justify-center p-10">

        <div className="w-full max-w-lg rounded-[32px] bg-white p-12 shadow-2xl">

          <h2 className="text-4xl font-bold text-blue-700">
            Driver Login
          </h2>

          <p className="mt-2 text-gray-500">
            Welcome back! Please login to continue.
          </p>

          <form
            className="mt-10 space-y-6"
            onSubmit={handleLogin}
          >

            {/* Mobile */}

            <div>

              <label className="mb-2 block font-medium text-gray-700">
                Mobile Number
              </label>

              <input
                type="text"
                placeholder="Enter Mobile Number"
                className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-blue-600"
              />

            </div>

            {/* Password */}

            <div>

              <label className="mb-2 block font-medium text-gray-700">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter Password"
                  className="w-full rounded-xl border border-gray-300 px-5 py-4 pr-20 outline-none focus:border-blue-600"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-blue-600 font-medium"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            {/* Remember */}

            <div className="flex items-center justify-between">

              <label className="flex items-center gap-2 text-gray-600">

                <input type="checkbox" />

                Remember Me

              </label>

              <button
                type="button"
                className="text-blue-700 hover:underline"
              >
                Forgot Password?
              </button>

            </div>

            {/* Login */}

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-700 py-4 text-lg font-semibold text-white hover:bg-blue-800 transition"
            >
              Login
            </button>

          </form>

          <div className="mt-10 border-t pt-6 text-center text-gray-500">

            Emergency Driver Portal

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;