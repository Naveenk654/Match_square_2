import { useState } from "react";
import { motion } from "framer-motion";
import { FaRocket, FaLightbulb, FaHandshake, FaChartLine, FaPlus, FaEye, FaUsers, FaGlobe, FaDollarSign } from "react-icons/fa";

export default function BusinessCenteredEntrepreneurDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: "Active Ventures",
      value: "3",
      change: "+1",
      changeType: "positive",
      icon: <FaRocket className="w-6 h-6" />,
      color: "cyan"
    },
    {
      title: "Total Funding",
      value: "$850K",
      change: "+$200K",
      changeType: "positive",
      icon: <FaDollarSign className="w-6 h-6" />,
      color: "green"
    },
    {
      title: "Investor Connections",
      value: "15",
      change: "+3",
      changeType: "positive",
      icon: <FaHandshake className="w-6 h-6" />,
      color: "blue"
    },
    {
      title: "Team Members",
      value: "12",
      change: "+2",
      changeType: "positive",
      icon: <FaUsers className="w-6 h-6" />,
      color: "yellow"
    }
  ];

  const ventures = [
    {
      id: 1,
      name: "TechFlow Analytics",
      description: "AI-powered business intelligence platform",
      stage: "Series A",
      funding: "$500K",
      status: "Active",
      teamSize: 8,
      investors: ["Alpha Ventures", "Tech Capital"]
    },
    {
      id: 2,
      name: "EcoPack Solutions",
      description: "Sustainable packaging for e-commerce",
      stage: "Seed",
      funding: "$250K",
      status: "Active",
      teamSize: 5,
      investors: ["Green Fund"]
    },
    {
      id: 3,
      name: "FitTech Pro",
      description: "AI personal training platform",
      stage: "Pre-seed",
      funding: "$100K",
      status: "Development",
      teamSize: 3,
      investors: ["Angel Investors"]
    }
  ];

  const opportunities = [
    {
      id: 1,
      type: "Property Match",
      property: "Downtown Office Space",
      location: "123 Main St, Downtown",
      price: "$2,500/month",
      matchScore: "95%",
      description: "Perfect for your tech startup"
    },
    {
      id: 2,
      type: "Investor Interest",
      investor: "Innovation Capital",
      amount: "$300K - $500K",
      focus: "SaaS, AI",
      matchScore: "88%",
      description: "Looking for AI-powered solutions"
    },
    {
      id: 3,
      type: "Franchise Partnership",
      franchise: "QuickServe Restaurant",
      location: "Multiple cities",
      investment: "$50K - $100K",
      matchScore: "82%",
      description: "Expanding rapidly, seeking partners"
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Ventures', icon: <FaRocket /> },
    { id: 'opportunities', label: 'Opportunities', icon: <FaLightbulb /> },
    { id: 'network', label: 'Network', icon: <FaHandshake /> }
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
          <h1 className="text-3xl font-bold text-white mb-2">Startup Hub</h1>
          <p className="text-slate-400">Build, launch, and scale your ventures</p>
        </div>
        <motion.button
          className="ms-btn flex items-center space-x-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FaPlus className="w-4 h-4" />
          <span>New Venture</span>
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
              <h3 className="text-xl font-semibold text-white mb-4">Your Ventures</h3>
              <div className="space-y-4">
                {ventures.map((venture, index) => (
                  <motion.div
                    key={venture.id}
                    className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                        <FaRocket className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{venture.name}</h4>
                        <p className="text-sm text-slate-400">{venture.description}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
                            {venture.stage}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            venture.status === 'Active' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {venture.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-medium text-white">{venture.funding}</p>
                        <p className="text-sm text-slate-400">{venture.teamSize} team members</p>
                        <p className="text-xs text-slate-500">
                          {venture.investors.length} investors
                        </p>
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
                <h4 className="font-medium text-white mb-1">Launch New Venture</h4>
                <p className="text-sm text-slate-400">Start your next big idea</p>
              </motion.button>

              <motion.button
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-green-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaHandshake className="w-4 h-4 text-green-400" />
                </div>
                <h4 className="font-medium text-white mb-1">Find Investors</h4>
                <p className="text-sm text-slate-400">Connect with funding sources</p>
              </motion.button>

              <motion.button
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaGlobe className="w-4 h-4 text-blue-400" />
                </div>
                <h4 className="font-medium text-white mb-1">Market Research</h4>
                <p className="text-sm text-slate-400">Analyze market opportunities</p>
              </motion.button>
            </div>
          </div>
        )}

        {activeTab === 'opportunities' && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">AI-Matched Opportunities</h3>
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
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm font-medium text-white">{opportunity.type}</span>
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                          {opportunity.matchScore} Match
                        </span>
                      </div>
                      <h4 className="font-medium text-white">
                        {opportunity.property || opportunity.investor || opportunity.franchise}
                      </h4>
                      <p className="text-sm text-slate-400 mt-1">{opportunity.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
                          {opportunity.location || opportunity.focus || opportunity.investment}
                        </span>
                        <span className="text-xs text-slate-400">
                          {opportunity.price || opportunity.amount}
                        </span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <motion.button
                        className="ms-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Connect
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'network' && (
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Your Network</h3>
            <p className="text-slate-400">Network management and collaboration tools coming soon...</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
