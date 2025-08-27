import { useState } from "react";
import { motion } from "framer-motion";
import { FaChartLine, FaDollarSign, FaHandshake, FaSearch, FaPlus, FaEye, FaUsers, FaGlobe, FaArrowUp } from "react-icons/fa";

export default function CapitalCenteredEntrepreneurDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: "Total Investments",
      value: "$2.4M",
      change: "+$180K",
      changeType: "positive",
      icon: <FaDollarSign className="w-6 h-6" />,
      color: "green"
    },
    {
      title: "Active Ventures",
      value: "8",
      change: "+2",
      changeType: "positive",
      icon: <FaArrowUp className="w-6 h-6" />,
      color: "blue"
    },
    {
      title: "ROI This Year",
      value: "18.5%",
      change: "+2.3%",
      changeType: "positive",
      icon: <FaChartLine className="w-6 h-6" />,
      color: "cyan"
    },
    {
      title: "Partners",
      value: "12",
      change: "+3",
      changeType: "positive",
      icon: <FaUsers className="w-6 h-6" />,
      color: "yellow"
    }
  ];

  const investments = [
    {
      id: 1,
      name: "Tech Startup Alpha",
      type: "SaaS",
      investment: "$500K",
      currentValue: "$750K",
      roi: "+50%",
      status: "Active",
      partner: "John Smith"
    },
    {
      id: 2,
      name: "Retail Chain Beta",
      type: "Retail",
      investment: "$300K",
      currentValue: "$420K",
      roi: "+40%",
      status: "Active",
      partner: "Sarah Johnson"
    },
    {
      id: 3,
      name: "Restaurant Venture",
      type: "Food & Beverage",
      investment: "$200K",
      currentValue: "$180K",
      roi: "-10%",
      status: "Monitoring",
      partner: "Mike Davis"
    }
  ];

  const opportunities = [
    {
      id: 1,
      name: "AI-Powered Analytics Platform",
      description: "Revolutionary business intelligence tool",
      investment: "$250K - $500K",
      potential: "High",
      founder: "Alex Chen",
      stage: "Series A"
    },
    {
      id: 2,
      name: "Sustainable Packaging Solutions",
      description: "Eco-friendly packaging for e-commerce",
      investment: "$100K - $300K",
      potential: "Medium",
      founder: "Emma Wilson",
      stage: "Seed"
    },
    {
      id: 3,
      name: "Fitness Tech Startup",
      description: "AI-powered personal training platform",
      investment: "$400K - $800K",
      potential: "High",
      founder: "David Lee",
      stage: "Series A"
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Portfolio', icon: <FaChartLine /> },
    { id: 'opportunities', label: 'Opportunities', icon: <FaSearch /> },
    { id: 'partners', label: 'Partners', icon: <FaHandshake /> }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Investment Portfolio</h1>
          <p className="text-slate-400">Track your investments and discover new opportunities</p>
        </div>
        <motion.button
          className="ms-btn flex items-center space-x-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FaPlus className="w-4 h-4" />
          <span>New Investment</span>
        </motion.button>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            className="ms-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-${stat.color}-500/20 rounded-lg flex items-center justify-center text-${stat.color}-400`}>
                {stat.icon}
              </div>
              <span className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-green-400' : 'text-red-400'
              }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-slate-400 text-sm">{stat.title}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Tabs */}
    <motion.div
        initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="ms-card p-1"
      >
        <div className="flex space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-cyan-500/20 text-cyan-400"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="ms-card p-6"
      >
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Active Investments</h3>
              <div className="space-y-4">
                {investments.map((investment, index) => (
                  <motion.div
                    key={investment.id}
                    className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                        <FaArrowUp className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{investment.name}</h4>
                        <p className="text-sm text-slate-400">Partner: {investment.partner}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
                            {investment.type}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            investment.status === 'Active' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {investment.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-medium text-white">{investment.currentValue}</p>
                        <p className={`text-sm ${investment.roi.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                          {investment.roi} ROI
                        </p>
                        <p className="text-xs text-slate-400">Invested: {investment.investment}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all">
                          <FaEye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.button
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-cyan-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaPlus className="w-4 h-4 text-cyan-400" />
                </div>
                <h4 className="font-medium text-white mb-1">New Investment</h4>
                <p className="text-sm text-slate-400">Add to your portfolio</p>
              </motion.button>

              <motion.button
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-green-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaSearch className="w-4 h-4 text-green-400" />
                </div>
                <h4 className="font-medium text-white mb-1">Find Opportunities</h4>
                <p className="text-sm text-slate-400">Discover new ventures</p>
              </motion.button>

              <motion.button
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaGlobe className="w-4 h-4 text-blue-400" />
                </div>
                <h4 className="font-medium text-white mb-1">Market Analysis</h4>
                <p className="text-sm text-slate-400">Research trends</p>
              </motion.button>
            </div>
          </div>
        )}

        {activeTab === 'opportunities' && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">Investment Opportunities</h3>
            <div className="space-y-4">
              {opportunities.map((opportunity, index) => (
                <motion.div
                  key={opportunity.id}
                  className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-white">{opportunity.name}</h4>
                      <p className="text-sm text-slate-400 mt-1">{opportunity.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
                          {opportunity.stage}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          opportunity.potential === 'High' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {opportunity.potential} Potential
                        </span>
                        <span className="text-xs text-slate-400">
                          Founder: {opportunity.founder}
                        </span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-medium text-white">{opportunity.investment}</p>
                      <motion.button
                        className="ms-btn mt-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Express Interest
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'partners' && (
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Investment Partners</h3>
            <p className="text-slate-400">Partner management and collaboration tools coming soon...</p>
          </div>
        )}
    </motion.div>
    </div>
  );
}
