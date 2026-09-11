import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginRequired() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full rounded-2xl border border-white/10 bg-white/5 p-8 text-center"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
          <Lock className="text-red-400" size={30} />
        </div>

        <h2 className="text-3xl font-bold mb-3">
          Login Required
        </h2>

        <p className="text-gray-400 mb-8">
          Please login to continue. You need an account to access this page.
        </p>

        <Link
          to="/auth/login"
          className="inline-block rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
        >
          Login
        </Link>
      </motion.div>
    </div>
  );
}