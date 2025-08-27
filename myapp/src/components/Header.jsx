import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaUser, FaSignOutAlt, FaBars, FaTimes, FaHome, FaBuilding } from "react-icons/fa";

export default function Header({ onLogout, showLogout = true, onLogoClick, userEmail, userName }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Dashboard", icon: <FaHome className="w-4 h-4" /> },
    { path: "/properties", label: "Properties", icon: <FaBuilding className="w-4 h-4" /> }
  ];

  const handleLogout = () => {
    setIsUserMenuOpen(false);
    onLogout();
    navigate("/");
  };

  const handleLogoClick = () => {
    if (onLogoClick) {
      onLogoClick();
    } else {
      navigate("/");
    }
    setIsMenuOpen(false);
  };

  const displayName = userName || userEmail || 'User';

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Enhanced Logo */}
          <motion.button 
            onClick={handleLogoClick}
            className="flex items-center space-x-2 group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center logo-animate"
              whileHover={{ 
                scale: 1.1, 
                rotate: 5,
                boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)"
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="text-white font-bold text-lg">MS</span>
            </motion.div>
            <motion.div 
              className="hidden sm:block"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-xl font-bold text-white">Match</span>
              <span className="text-xl font-bold gradient-text">Square</span>
            </motion.div>
          </motion.button>

          {/* Desktop Navigation */}
          {showLogout && (
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <motion.div key={item.path} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index }}>
                  <Link to={item.path} className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover-lift ${
                      location.pathname === item.path ? "bg-blue-500/20 text-blue-400 border border-blue-500/30 animate-pulse-glow" : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                    }`}>
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                      {item.icon}
                    </motion.div>
                    <span>{item.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
          )}

          {/* User Menu - Only show when authenticated */}
          {showLogout && (
            <div className="flex items-center space-x-4">
              {/* Enhanced User Profile */}
              <div className="relative">
                <motion.button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="flex items-center space-x-2 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all hover-lift" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <motion.div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center" whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                    <FaUser className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="hidden sm:block text-sm font-medium">{displayName}</span>
                </motion.button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div initial={{ opacity: 0, scale: 0.95, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -10 }} transition={{ duration: 0.2 }} className="absolute right-0 mt-2 w-56 bg-slate-800 rounded-lg shadow-lg border border-slate-700 py-1 z-50">
                      <motion.div className="px-4 py-2 border-b border-slate-700" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                        <p className="text-sm text-slate-300">Signed in as</p>
                        <p className="text-sm font-medium text-white">{userName || userEmail || 'user@example.com'}</p>
                      </motion.div>
                      <motion.button onClick={handleLogout} className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors" whileHover={{ x: 5 }} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                        <FaSignOutAlt className="w-4 h-4" />
                        <span>Sign out</span>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Enhanced Mobile Menu Button */}
              <motion.button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-lg transition-all hover-lift" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <FaTimes className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <FaBars className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          )}
        </div>

        {/* Enhanced Mobile Navigation */}
        {showLogout && (
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="md:hidden border-t border-slate-700/50">
                <nav className="py-4 space-y-2">
                  {navItems.map((item, index) => (
                    <motion.div key={item.path} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                      <Link to={item.path} onClick={() => setIsMenuOpen(false)} className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 hover-lift ${
                        location.pathname === item.path ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                      }`}>
                        <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                          {item.icon}
                        </motion.div>
                        <span>{item.label}</span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </motion.header>
  );
}
