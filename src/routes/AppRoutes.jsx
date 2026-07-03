/**
 * ---------------------------------------------------------
 * File: AppRoutes.jsx
 * Project: Ambulance Dispatch System
 * Module: Driver Frontend
 *
 * Description:
 * This file manages all application routes.
 * ---------------------------------------------------------
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Splash from "../pages/Splash";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import EmergencyRequest from "../pages/EmergencyRequest";
import Navigation from "../pages/Navigation";
import TripStatus from "../pages/TripStatus";
import TripHistory from "../pages/TripHistory";
import Notifications from "../pages/Notifications";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Authentication */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/splash"
          element={<Splash />}
        />

        {/* Dashboard */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Emergency */}

        <Route
          path="/emergency-request"
          element={<EmergencyRequest />}
        />

        {/* Navigation */}

        <Route
          path="/navigation"
          element={<Navigation />}
        />

        {/* Trip Status */}

        <Route
          path="/trip-status"
          element={<TripStatus />}
        />

        {/* Trip History */}

        <Route
          path="/trip-history"
          element={<TripHistory />}
        />

        {/* Notifications */}

        <Route
          path="/notifications"
          element={<Notifications />}
        />

        {/* Profile */}

        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* Settings */}

        <Route
          path="/settings"
          element={<Settings />}
        />

        {/* Invalid Route */}

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;