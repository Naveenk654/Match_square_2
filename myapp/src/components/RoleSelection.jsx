import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBuilding, FaStore, FaUserTie, FaChartLine, FaHandshake, FaRocket } from "react-icons/fa";

const roles = [
  {
    id: 'property-owner',
    title: 'Property Owner',
    desc: 'List & manage properties',
    longDesc: 'Maximize your property value with AI-powered tenant matching and market insights',
    icon: <FaBuilding size={32} className="text-blue-400" />,
    color: 'blue',
    features: ['Property listing', 'Market analytics', 'Tenant screening']
  },
  {
    id: 'franchise',
    title: 'Franchise',
    desc: 'Expand your business',
    longDesc: 'Scale your franchise network with strategic location planning and partner matching',
    icon: <FaStore size={32} className="text-yellow-400" />,
    color: 'yellow',
    features: ['Location scouting', 'Partner matching', 'Growth analytics']
  },
  {
    id: 'entrepreneur',
    title: 'Entrepreneur',
    desc: 'Start or invest in ventures',
    longDesc: 'Launch your next venture with perfect location matching and investment opportunities',
    icon: <FaUserTie size={32} className="text-cyan-400" />,
    color: 'cyan',
    features: ['Opportunity discovery', 'Investment matching', 'Business planning']
  }
];

const entrepreneurTypes = [
  {
    id: 'capital',
    title: 'Capital-Centered',
    subtitle: 'Investor',
    desc: 'I have capital to invest in promising ventures',
    icon: <FaChartLine size={24} className="text-blue-400" />,
    color: 'blue'
  },
  {
    id: 'business',
    title: 'Business-Centered',
    subtitle: 'Founder',
    desc: 'I have a business idea and need resources',
    icon: <FaRocket size={24} className="text-cyan-400" />,
    color: 'cyan'
  }
];

export default function RoleSelection({ onSelect }) {
  const [selected, setSelected] = useState(null);
  const [entrepreneurType, setEntrepreneurType] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRoleClick = (roleId) => {
    setSelected(roleId);
    setEntrepreneurType(null);
  };

  const handleSubmit = async () => {
    if (selected === 'entrepreneur' && !entrepreneurType) return;
    if (!selected) return;
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (selected === 'entrepreneur') {
      onSelect('entrepreneur', entrepreneurType);
    } else {
      onSelect(selected);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        className="ms-card p-8 w-full max-w-4xl mx-auto"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold gradient-text mb-3">Choose Your Role</h2>
          <p className="text-slate-300 text-lg">
            Select the role that best describes your goals and start your journey
          </p>
        </motion.div>

        {/* Role Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {roles.map((role, index) => (
            <motion.button
              key={role.id}
              className={`relative group p-6 rounded-xl border-2 transition-all duration-300 ${
                selected === role.id 
                  ? `border-${role.color}-400 bg-${role.color}-500/10 shadow-lg` 
                  : 'border-slate-700 bg-slate-800/50 hover:border-slate-600 hover:bg-slate-800/70'
              }`}
              onClick={() => handleRoleClick(role.id)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              {/* Icon */}
              <div className="flex items-center justify-center mb-4">
                <div className={`w-16 h-16 rounded-full bg-${role.color}-500/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  {role.icon}
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-2">{role.title}</h3>
                <p className="text-slate-300 text-sm mb-3">{role.desc}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{role.longDesc}</p>
                
                {/* Features */}
                <div className="mt-4 space-y-1">
                  {role.features.map((feature, idx) => (
                    <div key={idx} className="text-xs text-slate-500 flex items-center justify-center">
                      <span className="w-1 h-1 bg-slate-500 rounded-full mr-2"></span>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Selection Indicator */}
              {selected === role.id && (
                <motion.div
                  className="absolute top-4 right-4 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Entrepreneur Type Selection */}
        <AnimatePresence>
          {selected === "entrepreneur" && (
            <motion.div
              className="border-t border-slate-700 pt-6"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-xl font-semibold text-center text-cyan-400 mb-4">
                What type of entrepreneur are you?
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {entrepreneurTypes.map((type) => (
                  <motion.button
                    key={type.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      entrepreneurType === type.id
                        ? `border-${type.color}-400 bg-${type.color}-500/10`
                        : 'border-slate-600 bg-slate-800/50 hover:border-slate-500'
                    }`}
                    onClick={() => setEntrepreneurType(type.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg bg-${type.color}-500/20 flex items-center justify-center`}>
                        {type.icon}
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-white">{type.title}</div>
                        <div className="text-sm text-slate-400">{type.subtitle}</div>
                        <div className="text-xs text-slate-500 mt-1">{type.desc}</div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue Button */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            disabled={!selected || (selected === "entrepreneur" && !entrepreneurType) || isSubmitting}
            onClick={handleSubmit}
            className="ms-btn px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Setting up your dashboard...
              </div>
            ) : (
              <span>Continue to Dashboard</span>
            )}
          </motion.button>
        </motion.div>

        {/* Progress Indicator */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <div className={`w-2 h-2 rounded-full ${selected ? 'bg-blue-500' : 'bg-slate-600'}`}></div>
            <div className={`w-2 h-2 rounded-full ${selected && entrepreneurType ? 'bg-blue-500' : 'bg-slate-600'}`}></div>
          </div>
          <p className="text-xs text-slate-500 mt-2">Step 2 of 3</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
