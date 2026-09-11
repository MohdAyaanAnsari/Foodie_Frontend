import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { User, Mail, Phone, CalendarDays, LogOut } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { logout } from "@/api/auth";
import { AnimatePresence, motion } from "framer-motion";

export const Route = createFileRoute("/public/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate({
        to: "/auth/login",
        replace: true,
      });
    }
  }, [loading, isAuthenticated, navigate]);

  // Don't show profile while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-gray-400 animate-pulse">
          Loading profile...
        </div>
      </div>
    );
  }

  // Prevent profile UI from rendering before redirect
  if (!isAuthenticated || !user) {
    return null;
  }

  const formatDate = (date: string | undefined) => {
    if (!date)
      return "Not provided";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };


  const handleLogout = async () => {
    try {
      setLoggingOut(true); const response = await logout();
      if (response.success) {
        navigate({
          to: "/auth/login"
        });
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-2">
            My Account
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold">
            Profile
          </h1>

          <p className="text-gray-400 mt-2">
            Manage your personal information
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">

          {/* Profile Header */}
          <div className="p-6 sm:p-8 border-b border-white/10 flex items-center gap-5">

            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center">
              <User size={38} />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold">
                {user.name}
              </h2>

              <p className="text-gray-400 mt-1">
                {user.email}
              </p>
            </div>
          </div>

          {/* User Information */}
          <div className="p-6 sm:p-8">

            <h3 className="text-lg font-semibold mb-6">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Name */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2 text-gray-400">
                  <User size={18} />
                  <span className="text-sm">
                    Full Name
                  </span>
                </div>

                <p className="font-medium">
                  {user.name || "Not provided"}
                </p>
              </div>

              {/* Email */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2 text-gray-400">
                  <Mail size={18} />
                  <span className="text-sm">
                    Email
                  </span>
                </div>

                <p className="font-medium break-all">
                  {user.email}
                </p>
              </div>

              {/* Mobile */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2 text-gray-400">
                  <Phone size={18} />
                  <span className="text-sm">
                    Mobile
                  </span>
                </div>

                <p className="font-medium">
                  {user.mobile || "Not provided"}
                </p>
              </div>

              {/* DOB */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2 text-gray-400">
                  <CalendarDays size={18} />
                  <span className="text-sm">
                    Date of Birth
                  </span>
                </div>

                <p className="font-medium">
                  {formatDate(user.dob)}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={() => setShowLogoutModal(true)}
          disabled={loggingOut}
          className="mt-6 w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
      <AnimatePresence>
        {showLogoutModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowLogoutModal(false)}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-2xl">

                <div className="flex justify-center mb-5">
                  <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center">
                    <LogOut className="text-red-400" size={30} />
                  </div>
                </div>

                <h2 className="text-2xl font-semibold text-center text-white">
                  Logout
                </h2>

                <p className="mt-3 text-center text-gray-400">
                  Are you sure you want to logout?
                </p>

                <div className="mt-8 flex gap-3">

                  <button
                    onClick={() => setShowLogoutModal(false)}
                    className="flex-1 rounded-xl border border-white/10 py-3 text-white hover:bg-white/10 transition cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={async () => {
                      setShowLogoutModal(false);
                      await handleLogout();
                    }}
                    disabled={loggingOut}
                    className="flex-1 rounded-xl bg-red-500 py-3 font-semibold text-white hover:bg-red-600 transition disabled:opacity-50 cursor-pointer"
                  >
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>

                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
