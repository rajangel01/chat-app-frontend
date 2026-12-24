import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

export default function Home() {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-[#080d1a] text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/25">
          <MessageCircle size={28} />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Welcome to Chat<span className="text-indigo-400">Sphere</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            {user
              ? `Hi ${user.fullName}, aapke chats ready hain.`
              : "Simple aur fast real-time messaging app. Dosto se turant connect karein."}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          {user ? (
            <>
              <Link
                to="/chat"
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-sm transition"
              >
                Open Chat →
              </Link>
              <button
                type="button"
                onClick={logout}
                className="px-5 py-2.5 rounded-xl border border-white/15 hover:bg-white/5 text-sm text-gray-300 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-sm transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-2.5 rounded-xl border border-white/15 hover:bg-white/5 font-semibold text-sm transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}