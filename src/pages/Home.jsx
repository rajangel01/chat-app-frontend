import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

const features = [
  {
    icon: "💬",
    title: "Real-Time Messaging",
    description:
      "Enjoy smooth conversations and exchange messages instantly with your friends.",
  },
  {
    icon: "🔐",
    title: "Secure Authentication",
    description:
      "Your account is protected with JWT-based secure login and registration.",
  },
  {
    icon: "👥",
    title: "Connect with People",
    description:
      "Discover users and build meaningful connections through conversations.",
  },
  {
    icon: "📱",
    title: "Responsive Experience",
    description:
      "Stay connected seamlessly across desktop, tablet, and mobile devices.",
  },
  {
    icon: "⚡",
    title: "Simple & Fast",
    description:
      "A clean and intuitive interface makes communication effortless.",
  },
  {
    icon: "🌙",
    title: "Modern Interface",
    description:
      "Experience a comfortable messaging environment with live typing & online status.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Sign up in a few simple steps and become part of ChatSphere.",
  },
  {
    number: "02",
    title: "Find Your People",
    description:
      "Search for other users and start building your connections.",
  },
  {
    number: "03",
    title: "Start Conversations",
    description:
      "Send messages in real time and enjoy seamless communication.",
  },
];

const faqs = [
  {
    question: "What is ChatSphere?",
    answer:
      "ChatSphere is a modern real-time messaging web application designed to make online communication simple and accessible.",
  },
  {
    question: "How can I join ChatSphere?",
    answer:
      "You can create a free account using the Register option and then log in to access your chats.",
  },
  {
    question: "Can I use ChatSphere on mobile?",
    answer:
      "Yes, the interface is fully responsive and works smoothly across desktop, tablet, and mobile screens.",
  },
  {
    question: "Is ChatSphere free to use?",
    answer:
      "Yes, ChatSphere is completely free to use. Simply register and start chatting.",
  },
];

const navLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Features", "#features"],
  ["How It Works", "#how-it-works"],
  ["FAQ", "#faq"],
];

export default function Home() {
  const { user, logout } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <div className="min-h-screen bg-[#080d1a] text-white overflow-x-clip scroll-smooth">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-[#080d1a]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-xl">💬</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">
              Chat<span className="text-blue-500">Sphere</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-gray-300 text-sm">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="hover:text-blue-400 transition"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to="/chat"
                  className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 font-semibold transition shadow-lg shadow-blue-600/20"
                >
                  Open Chat →
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="px-4 py-2.5 text-sm text-gray-300 hover:text-red-400 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-5 py-2.5 text-gray-300 hover:text-white transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 font-semibold transition shadow-lg shadow-blue-600/20"
                >
                  Get Started →
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl p-2"
            aria-label="Toggle navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden px-6 pb-5 flex flex-col gap-4 text-gray-300 border-t border-white/10 pt-5">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-400"
              >
                {label}
              </a>
            ))}

            <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
              {user ? (
                <>
                  <Link
                    to="/chat"
                    onClick={() => setMenuOpen(false)}
                    className="text-blue-400 font-semibold"
                  >
                    Open Chat →
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                    className="text-left text-red-400"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="text-blue-400"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="font-semibold"
                  >
                    Create Account →
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-28 scroll-mt-20"
      >
        <div className="absolute top-10 right-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="grid lg:grid-cols-2 gap-16 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-500/10 rounded-full px-4 py-2 text-blue-400 text-sm mb-7">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              {user
                ? `Welcome back, ${user.fullName}`
                : "A Better Way to Stay Connected"}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.12] tracking-tight">
              Every Conversation
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                Starts With
              </span>
              a Connection.
            </h1>

            <p className="mt-7 text-gray-400 text-lg leading-8 max-w-xl">
              Welcome to ChatSphere — a modern messaging platform designed to
              bring people closer. Connect with friends, share your thoughts,
              and make every conversation count.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              {user ? (
                <Link
                  to="/chat"
                  className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold transition shadow-xl shadow-blue-600/20"
                >
                  Open Your Chats →
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold transition shadow-xl shadow-blue-600/20"
                >
                  Get Started Free →
                </Link>
              )}

              <a
                href="#features"
                className="px-8 py-4 rounded-xl border border-white/15 hover:bg-white/5 transition font-semibold"
              >
                Explore Features
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-12 text-sm text-gray-400">
              <span>✓ Real-time messaging</span>
              <span>✓ Modern interface</span>
              <span>✓ Responsive design</span>
            </div>
          </div>

          {/* CHAT PREVIEW */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative bg-[#111a2d] border border-white/10 rounded-3xl p-5 md:p-7 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <h3 className="font-bold text-lg">Messages</h3>
                  <p className="text-gray-500 text-sm">Your conversations</p>
                </div>
                <span className="text-2xl">✉️</span>
              </div>

              <div className="flex items-center gap-3 py-5 border-b border-white/5">
                <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center font-bold">
                  A
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-[#111a2d]" />
                </div>

                <div className="flex-1">
                  <h4 className="font-semibold">Alex Johnson</h4>
                  <p className="text-green-400 text-xs">Online</p>
                </div>

                <span className="text-gray-500 text-xs">Now</span>
              </div>

              <div className="py-7 space-y-5">
                <div className="bg-[#202c42] p-4 rounded-2xl rounded-tl-sm max-w-[85%]">
                  <p className="text-gray-200 text-sm">
                    Hey! Welcome to ChatSphere 👋
                  </p>
                  <span className="text-gray-500 text-xs mt-2 block">
                    10:30 AM
                  </span>
                </div>

                <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-sm max-w-[85%] ml-auto">
                  <p className="text-white text-sm">
                    Hey Alex! Happy to be here.
                  </p>
                  <span className="text-blue-200 text-xs mt-2 block">
                    10:31 AM ✓✓
                  </span>
                </div>

                <div className="bg-[#202c42] p-4 rounded-2xl rounded-tl-sm max-w-[85%]">
                  <p className="text-gray-200 text-sm">
                    Let&apos;s make every conversation count! 😊
                  </p>
                  <span className="text-gray-500 text-xs mt-2 block">
                    10:32 AM
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#202c42] p-3 rounded-xl">
                <span className="text-gray-500">＋</span>
                <span className="flex-1 text-sm text-gray-500">
                  Type your message...
                </span>
                <span className="bg-blue-600 rounded-lg px-4 py-2 text-sm">
                  ➤
                </span>
              </div>

              <p className="text-center text-gray-600 text-xs mt-5">
                Chat preview — illustrative interface
              </p>
            </div>

            <div className="absolute -bottom-6 left-2 sm:-left-4 md:-left-8 bg-[#17243a] border border-white/10 rounded-xl px-5 py-3.5 shadow-xl">
              <p className="text-green-400 text-sm font-semibold">● Connected</p>
              <p className="text-xs text-gray-400 mt-1">
                Communication made simple
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="bg-[#0d1525] border-y border-white/5 py-24 px-6 scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-blue-400 text-sm font-bold tracking-widest uppercase">
            About ChatSphere
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-5">
            Communication Without Complexity.
          </h2>

          <p className="text-gray-400 text-lg leading-8 mt-8 max-w-3xl mx-auto">
            ChatSphere is a modern messaging web application built with the
            vision of making online communication simple, accessible, and
            enjoyable. We believe that technology should bring people closer,
            not make communication complicated.
          </p>

          <p className="text-gray-400 text-lg leading-8 mt-5 max-w-3xl mx-auto">
            Whether you want to catch up with friends or start a new
            conversation, ChatSphere provides a clean digital space to connect
            and communicate.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-sm font-bold tracking-widest uppercase">
              Features
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4">
              Everything You Need to Connect
            </h2>

            <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
              Thoughtfully designed features for a simple and enjoyable
              messaging experience.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group bg-[#111a2d] border border-white/10 rounded-2xl p-8 hover:border-blue-500/60 hover:-translate-y-1 transition duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>

                <p className="text-gray-400 leading-7">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-[#0d1525] py-24 px-6 border-y border-white/5 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-sm font-bold tracking-widest uppercase">
              Getting Started
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4">
              Three Steps. Endless Conversations.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-[#111a2d] border border-white/10 rounded-2xl p-8"
              >
                <span className="text-5xl font-bold text-blue-500/40">
                  {step.number}
                </span>

                <h3 className="text-2xl font-bold mt-6 mb-4">{step.title}</h3>

                <p className="text-gray-400 leading-7">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-blue-400 text-sm font-bold tracking-widest uppercase">
            Technology
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            Powered by Modern Technologies
          </h2>

          <p className="text-gray-400 mt-5 mb-10">
            Built using the MERN stack and Socket.IO to deliver a fast,
            real-time web application experience.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "MongoDB",
              "Express.js",
              "React.js",
              "Node.js",
              "Socket.IO",
              "Tailwind CSS",
            ].map((tech) => (
              <div
                key={tech}
                className="px-7 py-4 bg-[#111a2d] border border-white/10 rounded-xl text-blue-400 font-semibold hover:border-blue-500 transition"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="bg-[#0d1525] py-24 px-6 border-y border-white/5 scroll-mt-20"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-blue-400 text-sm font-bold tracking-widest uppercase">
              FAQ
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="bg-[#111a2d] border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? -1 : index)
                  }
                  className="w-full flex justify-between items-center text-left p-6 font-semibold hover:text-blue-400 transition"
                >
                  {faq.question}
                  <span className="text-blue-400 text-xl ml-4">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                {activeFaq === index && (
                  <div className="px-6 pb-6 text-gray-400 leading-7">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto relative overflow-hidden bg-gradient-to-br from-blue-700 to-indigo-800 rounded-3xl p-10 md:p-16 text-center">
          <div className="absolute w-72 h-72 bg-white/10 blur-3xl rounded-full -top-32 -right-20 pointer-events-none" />

          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold">
              Your Next Conversation Starts Here.
            </h2>

            <p className="text-blue-100 mt-6 text-lg max-w-2xl mx-auto">
              Join ChatSphere and experience a simpler, more connected way to
              communicate.
            </p>

            {user ? (
              <Link
                to="/chat"
                className="inline-block mt-9 px-9 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-gray-100 transition shadow-xl"
              >
                Go to Chat →
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="inline-block mt-9 px-9 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-gray-100 transition shadow-xl"
                >
                  Create Your Account →
                </Link>

                <p className="text-blue-200 text-sm mt-5">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-white underline font-semibold"
                  >
                    Login here
                  </Link>
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050914] border-t border-white/10 pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 pb-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold">
              Chat<span className="text-blue-500">Sphere</span>
            </h2>

            <p className="text-gray-500 mt-5 max-w-sm leading-7">
              A modern space for conversations, connections, and meaningful
              communication.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-5">Quick Links</h3>
            <div className="flex flex-col gap-4 text-gray-400 text-sm">
              <a href="#home" className="hover:text-blue-400">Home</a>
              <a href="#about" className="hover:text-blue-400">About Us</a>
              <a href="#features" className="hover:text-blue-400">Features</a>
              <a href="#faq" className="hover:text-blue-400">FAQ</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-5">Account</h3>
            <div className="flex flex-col gap-4 text-gray-400 text-sm">
              {user ? (
                <>
                  <Link to="/chat" className="hover:text-blue-400">
                    Open Chat
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="text-left hover:text-red-400"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="hover:text-blue-400">
                    Login
                  </Link>
                  <Link to="/register" className="hover:text-blue-400">
                    Create Account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} ChatSphere. All rights reserved.</p>
          <p>Designed for better conversations. 💙</p>
        </div>
      </footer>
    </div>
  );
}