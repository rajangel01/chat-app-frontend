import { Link } from "react-router-dom";
import { MessageCircle, ShieldCheck, Zap, Smartphone, ArrowRight, LogOut } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

export default function Home() {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-[#080d1a] text-white flex flex-col">
      {/* Navbar */}
      <header className="border-b border-white/10 bg-[#080d1a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
              <MessageCircle size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Chat<span className="text-indigo-400">Sphere</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to="/chat"
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold transition flex items-center gap-1.5"
                >
                  Open Chat <ArrowRight size={16} />
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  title="Logout"
                  className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-white/5 transition"
                >
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm text-gray-300 hover:text-white transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold transition"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Hero */}
      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-5 py-14 md:py-20 w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {user ? `Welcome back, ${user.fullName}` : "Real-time messaging, simplified"}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
              Fast, Simple &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">
                Real-Time
              </span>{" "}
              Messaging.
            </h1>

            <p className="mt-5 text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg">
              Connect with friends instantly with live typing indicators, online
              status, and a clean interface built for both mobile and desktop.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {user ? (
                <Link
                  to="/chat"
                  className="px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold transition flex items-center gap-2 shadow-lg shadow-indigo-600/20"
                >
                  Continue to Chat <ArrowRight size={18} />
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold transition flex items-center gap-2 shadow-lg shadow-indigo-600/20"
                  >
                    Start Chatting Free <ArrowRight size={18} />
                  </Link>
                  <Link
                    to="/login"
                    className="px-7 py-3.5 rounded-xl border border-white/15 hover:bg-white/5 font-semibold transition"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>

            {/* 3 Quick Highlights */}
            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <Zap size={18} className="text-indigo-400" />
                <span className="text-sm font-medium">Instant Sync</span>
                <span className="text-xs text-gray-500">Live Socket.IO chat</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <ShieldCheck size={18} className="text-indigo-400" />
                <span className="text-sm font-medium">Secure Auth</span>
                <span className="text-xs text-gray-500">JWT protected</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <Smartphone size={18} className="text-indigo-400" />
                <span className="text-sm font-medium">Mobile Ready</span>
                <span className="text-xs text-gray-500">Works everywhere</span>
              </div>
            </div>
          </div>

          {/* Right: Compact Chat Preview */}
          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-600/15 blur-3xl rounded-full pointer-events-none" />

            <div className="relative bg-[#111a2d] border border-white/10 rounded-2xl p-5 shadow-2xl">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="relative w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-semibold text-sm">
                  R
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#111a2d]" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Rahul Sharma</p>
                  <p className="text-xs text-emerald-400">Online</p>
                </div>
              </div>

              <div className="py-5 space-y-3.5 text-sm">
                <div className="bg-[#1e293b] text-gray-200 px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-[80%]">
                  Hey! App live ho gaya kya?
                </div>
                <div className="bg-indigo-600 text-white px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[80%] ml-auto">
                  Haan, abhi deploy kiya. Fast chal raha hai! 🚀
                </div>
                <div className="bg-[#1e293b] text-gray-200 px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-[75%]">
                  Badhiya hai, mobile par bhi smooth hai.
                </div>
              </div>

              <div className="flex items-center gap-2 bg-[#0b1220] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-gray-500">
                <span className="flex-1">Type a message...</span>
                <span className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-medium">
                  Send
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 py-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} ChatSphere. Built with MERN & Socket.IO.
      </footer>
    </div>
  );
}