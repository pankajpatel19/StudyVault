import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X, LogOut, BookOpen } from "lucide-react";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminName");
    navigate("/admin/login");
    setIsOpen(false);
  };

  const handleNavClick = () => setIsOpen(false);

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
      isActive
        ? "bg-indigo-500 text-white shadow-sm"
        : "text-slate-300 hover:text-white hover:bg-slate-700"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 to-slate-800 shadow-lg border-b border-slate-700">
      <div className="container mx-auto px-4">
        <div className="py-4 flex justify-between items-center">
          {/* Logo */}
          <NavLink
            to="/admin/dashboard"
            className="flex items-center gap-3 group"
            onClick={handleNavClick}
          >
            <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-lg shadow-md">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">Admin Panel</span>
          </NavLink>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/admin/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/admin/users" className={navLinkClass}>
              Users
            </NavLink>
            <NavLink to="/admin/notes" className={navLinkClass}>
              Notes
            </NavLink>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2.5 text-red-400 hover:bg-red-500/20 hover:text-red-300 rounded-lg transition-all duration-200"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-lg transition-all duration-200"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-slate-700 mt-4 animate-slideDown">
            <div className="flex flex-col gap-2">
              <NavLink
                to="/admin/dashboard"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
                    isActive
                      ? "bg-indigo-500 text-white shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-slate-700"
                  }`
                }
                onClick={handleNavClick}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/admin/users"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
                    isActive
                      ? "bg-indigo-500 text-white shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-slate-700"
                  }`
                }
                onClick={handleNavClick}
              >
                Users
              </NavLink>
              <NavLink
                to="/admin/notes"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
                    isActive
                      ? "bg-indigo-500 text-white shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-slate-700"
                  }`
                }
                onClick={handleNavClick}
              >
                Notes
              </NavLink>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-3 text-red-400 hover:bg-red-500/20 hover:text-red-300 rounded-lg transition-all duration-200 font-medium w-full mt-2 border-t border-slate-700 pt-4"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default AdminNavbar;
