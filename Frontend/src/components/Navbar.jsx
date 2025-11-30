import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  LogOut,
  User,
  Upload,
  BookOpen,
  ChevronDown,
} from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
    setIsOpen(false);
  };

  const handleNavClick = () => {
    setIsOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
      isActive
        ? "bg-indigo-500 text-white shadow-sm"
        : "text-slate-300 hover:text-white hover:bg-slate-700"
    }`;

  const StyledNavLink = ({ to, icon: Icon, children }) => (
    <NavLink to={to} onClick={handleNavClick} className={navLinkClass}>
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </NavLink>
  );

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 to-slate-800 shadow-lg border-b border-slate-700">
      <div className="container mx-auto px-4">
        <div className="py-4 flex justify-between items-center">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-3 group"
            onClick={handleNavClick}
          >
            <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-lg shadow-md group-hover:shadow-lg transition-shadow">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">StudyVault</span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <StyledNavLink to="/">Home</StyledNavLink>
            <StyledNavLink to="/notes" icon={BookOpen}>
              Notes
            </StyledNavLink>

            {user ? (
              <>
                <StyledNavLink to="/quiz" icon={User}>
                  Play Quiz
                </StyledNavLink>
                <StyledNavLink to="/profile" icon={User}>
                  Profile
                </StyledNavLink>
                <StyledNavLink
                  to="/my-purchases"
                  className="text-gray-700 hover:text-purple-600 transition"
                >
                  My Purchases
                </StyledNavLink>
                {user.isAdmin && (
                  <StyledNavLink to="/upload" icon={Upload}>
                    Upload
                  </StyledNavLink>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 ml-2 bg-gradient-to-r from-red-50 to-red-100 text-red-600 rounded-lg hover:from-red-100 hover:to-red-200 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
                      isActive
                        ? "bg-indigo-500 text-white shadow-sm"
                        : "text-slate-300 hover:text-white hover:bg-slate-700"
                    }`
                  }
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg transition-all duration-200 font-medium ml-2 shadow-sm hover:shadow-md ${
                      isActive
                        ? "bg-indigo-700 text-white shadow-md"
                        : "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white hover:from-indigo-700 hover:to-cyan-600"
                    }`
                  }
                >
                  Register
                </NavLink>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-100 bg-slate-900">
            <div className="px-4 py-4 flex flex-col gap-2">
              <StyledNavLink to="/">Home</StyledNavLink>
              <StyledNavLink to="/notes" icon={BookOpen}>
                Notes
              </StyledNavLink>

              {user ? (
                <>
                  <StyledNavLink to="/profile" icon={User}>
                    Profile
                  </StyledNavLink>
                  {user.isAdmin && (
                    <StyledNavLink to="/upload" icon={Upload}>
                      Upload
                    </StyledNavLink>
                  )}

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200 font-medium w-full justify-start"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    onClick={handleNavClick}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-lg transition-all duration-200 font-medium ${
                        isActive
                          ? "bg-blue-100 text-blue-600 shadow-sm"
                          : "text-gray-700 hover:bg-gray-100"
                      }`
                    }
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    onClick={handleNavClick}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-lg transition-all duration-200 font-medium mt-2 ${
                        isActive
                          ? "bg-blue-700 text-white shadow-md"
                          : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                      }`
                    }
                  >
                    Register
                  </NavLink>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
