import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, User } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const navLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Services",
    path: "/services",
  },
  {
    name: "AI Assistant",
    path: "/chat",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name:"Contact",
    path:"/contact",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6">
        {/* Logo */}

        <NavLink
          to="/"
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 rounded-xl bg-[#1E3A8A] flex items-center justify-center shadow-md">
            <span className="text-white text-2xl font-bold">N</span>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Nagrik AI
            </h2>

            <p className="text-xs text-slate-500">
              Government Services, Simplified.
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `font-medium transition-all duration-200 ${
                  isActive
                    ? "text-[#1E3A8A]"
                    : "text-slate-600 hover:text-[#1E3A8A]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Side */}

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="text-slate-600 hover:text-[#1E3A8A] transition"
          >
            GitHub
          </a>

          {user ? (
            <NavLink
              to="/profile"
              className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 hover:bg-slate-100 transition"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E3A8A] text-white">
                <User size={16} />
              </div>

              <span className="font-medium">
                {user.name.split(" ")[0]}
              </span>
            </NavLink>
          ) : (
            <NavLink
              to="/login"
              className="px-5 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 transition"
            >
              Login
            </NavLink>
          )}

          <NavLink
            to="/chat"
            className="px-5 py-2 rounded-xl bg-[#FF9933] text-white hover:opacity-90 transition shadow-md"
          >
            Ask AI
          </NavLink>
        </div>

        {/* Mobile Button */}

        <button
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200">
          <div className="flex flex-col gap-5 px-6 py-6">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="font-medium text-slate-700"
              >
                {item.name}
              </NavLink>
            ))}

            {user ? (
              <NavLink
                to="/profile"
                className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 hover:bg-slate-100 transition"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E3A8A] text-white">
                  <User size={16} />
                </div>

                <span className="font-medium">
                  {user.name.split(" ")[0]}
                </span>
              </NavLink>
            ) : (
              <NavLink
                to="/login"
                className="px-5 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 transition"
              >
                Login
              </NavLink>
            )}

            <NavLink
              to="/chat"
              className="bg-[#FF9933] text-white rounded-xl py-3 text-center"
              onClick={() => setIsOpen(false)}
            >
              Ask AI
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;