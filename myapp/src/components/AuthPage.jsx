import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaRocket, FaShieldAlt, FaBolt } from "react-icons/fa";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function AuthPage({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (isLogin) {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: formData.email, password: formData.password }),
        });
        if (!res.ok) throw new Error("Login failed");
        const data = await res.json();
        onAuthSuccess(data.token, data.user);
      } else {
        if (formData.password !== formData.confirmPassword) {
          throw new Error("Passwords do not match");
        }
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name || "User",
            email: formData.email,
            password: formData.password,
          }),
        });
        if (!res.ok) {
          const msg = await res.text();
          throw new Error(msg || "Signup failed");
        }
        const data = await res.json();
        onAuthSuccess(data.token, data.user);
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Soft floating blobs */}
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"
          animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-xl"
          animate={{ x: [0, -80, 0], y: [0, 60, 0], scale: [1, 0.8, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-24 h-24 bg-green-500/10 rounded-full blur-xl"
          animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Aurora light layers */}
        <motion.div
          className="absolute -inset-x-20 top-0 h-[60%] opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(50% 50% at 10% 10%, rgba(59,130,246,0.35), transparent 60%), radial-gradient(50% 50% at 90% 20%, rgba(6,182,212,0.28), transparent 60%)",
            mixBlendMode: "screen",
          }}
          animate={{ opacity: [0.35, 0.55, 0.35], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -inset-x-20 bottom-0 h-[50%] opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(50% 50% at 20% 80%, rgba(16,185,129,0.28), transparent 60%), radial-gradient(50% 50% at 80% 90%, rgba(99,102,241,0.25), transparent 60%)",
            mixBlendMode: "screen",
          }}
          animate={{ opacity: [0.3, 0.5, 0.3], y: [0, 25, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Subtle animated grid overlay */}
        <motion.div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundSize: "40px 40px",
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)",
          }}
          animate={{ x: [0, 20, 0], y: [0, 10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        {/* Confetti-like floating shapes */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-sm bg-white/30"
            style={{ top: `${10 + i * 10}%`, left: `${(i * 13) % 90 + 5}%` }}
            animate={{ y: [0, -30, 0], rotate: [0, 180, 360] }}
            transition={{ duration: 12 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <motion.div
        className="ms-card px-8 pt-10 pb-8 w-full max-w-md mx-auto relative z-10"
        initial={{ scale: 0.9, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        whileHover={{ rotateZ: -0.6 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ transformPerspective: 800 }}
      >
        {/* Header */}
        <motion.div className="text-center mb-8" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          {/* Logo with pulse ring and orbiters */}
          <div className="relative w-24 h-24 mx-auto mb-6">
            {/* Pulse ring */}
            <motion.div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(59,130,246,0.35), transparent 70%)" }} animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.3, 0.6] }} transition={{ duration: 2.2, repeat: Infinity }} />

            {/* Core logo */}
            <motion.div className="relative w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto shadow-xl" whileHover={{ rotate: 360, scale: 1.05 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
              <FaRocket className="text-white text-3xl" />
            </motion.div>

            {/* Orbiting particles */}
            <motion.div className="absolute inset-0" style={{ transformOrigin: "50% 50%" }} animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/70" />
              <div className="absolute -bottom-1 left-6 w-1.5 h-1.5 rounded-full bg-cyan-300/80" />
            </motion.div>
          </div>

          <motion.h1 className="text-4xl font-bold gradient-text mb-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            Welcome to MatchSquare
          </motion.h1>
          <motion.p className="text-slate-300 text-lg leading-relaxed mb-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            Connect with <span className="font-semibold text-blue-400">Property Owners</span>,{" "}
            <span className="font-semibold text-yellow-400">Franchises</span> and{" "}
            <span className="font-semibold text-cyan-400">Entrepreneurs</span>
          </motion.p>
          <motion.p className="text-slate-400 text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            AI-powered matches • Simple onboarding • Fast growth
          </motion.p>
        </motion.div>

        {/* Form */}
        <motion.form className="space-y-4" onSubmit={handleSubmit} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
          {/* Name (signup) */}
          <AnimatePresence>
            {!isLogin && (
              <motion.div className="relative" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.35 }}>
                <input type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleInputChange} className="ms-input w-full" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Email */}
          <motion.div className="relative" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaEnvelope className="text-slate-400 text-sm" />
            </div>
            <input type="email" name="email" placeholder="Enter your email" required value={formData.email} onChange={handleInputChange} className="ms-input w-full pl-10 pr-4" />
          </motion.div>

          {/* Password */}
          <motion.div className="relative" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaLock className="text-slate-400 text-sm" />
            </div>
            <input type={showPassword ? "text" : "password"} name="password" placeholder="Enter your password" minLength={6} required value={formData.password} onChange={handleInputChange} className="ms-input w-full pl-10 pr-12" />
            <motion.button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-300 transition-colors" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              {showPassword ? <FaEyeSlash className="text-sm" /> : <FaEye className="text-sm" />}
            </motion.button>
          </motion.div>

          {/* Confirm Password (Sign Up Only) */}
          <AnimatePresence>
            {!isLogin && (
              <motion.div className="relative" initial={{ height: 0, opacity: 0, x: -20 }} animate={{ height: "auto", opacity: 1, x: 0 }} exit={{ height: 0, opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaShieldAlt className="text-slate-400 text-sm" />
                </div>
                <input type="password" name="confirmPassword" placeholder="Confirm your password" minLength={6} required value={formData.confirmPassword} onChange={handleInputChange} className="ms-input w-full pl-10 pr-4" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <motion.button type="submit" disabled={isLoading} className="ms-btn w-full mt-6 relative overflow-hidden" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
            {isLoading ? (
              <motion.div className="flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                {isLogin ? "Signing in..." : "Creating account..."}
              </motion.div>
            ) : (
              <span>{isLogin ? "Sign In" : "Create Account"}</span>
            )}
          </motion.button>

          {error && <p className="text-center text-red-400 text-sm mt-2">{error}</p>}
        </motion.form>

        {/* Toggle Login/Signup */}
        <motion.div className="text-center mt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <p className="text-slate-400 text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <motion.button className="ml-2 text-cyan-400 hover:text-cyan-300 font-medium transition-colors" onClick={() => {
              setIsLogin(!isLogin);
              setFormData({ ...formData, password: "", confirmPassword: "" });
              setError("");
            }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              {isLogin ? "Sign up!" : "Sign in"}
            </motion.button>
          </p>
        </motion.div>

        {/* Features Preview */}
        <motion.div className="mt-8 pt-6 border-t border-slate-700/50" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <div className="grid grid-cols-3 gap-4 text-center">
            <motion.div className="space-y-2" whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
              <motion.div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto" whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                <FaRocket className="text-blue-400 text-lg" />
              </motion.div>
              <p className="text-xs text-slate-400">AI Matching</p>
            </motion.div>
            <motion.div className="space-y-2" whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
              <motion.div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center mx-auto" whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                <FaBolt className="text-cyan-400 text-lg" />
              </motion.div>
              <p className="text-xs text-slate-400">Fast Setup</p>
            </motion.div>
            <motion.div className="space-y-2" whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
              <motion.div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto" whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                <FaShieldAlt className="text-green-400 text-lg" />
              </motion.div>
              <p className="text-xs text-slate-400">Secure</p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
