import { useState } from "react";
import { motion } from "framer-motion";
import { FaStore, FaChartLine, FaMapMarkerAlt, FaHandshake, FaPlus, FaEye, FaEdit, FaUsers, FaGlobe } from "react-icons/fa";

export default function FranchiseDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: "Total Locations",
      value: "8",
      change: "+2",
      changeType: "positive",
      icon: <FaStore className="w-6 h-6" />,
      color: "yellow"
    },
    {
      title: "Active Partnerships",
      value: "12",
      change: "+3",
      changeType: "positive",
      icon: <FaHandshake className="w-6 h-6" />,
      color: "green"
    },
    {
      title: "Revenue Growth",
      value: "24%",
      change: "+8%",
      changeType: "positive",
      icon: <FaChartLine className="w-6 h-6" />,
      color: "cyan"
    },
    {
      title: "Team Members",
      value: "45",
      change: "+5",
      changeType: "positive",
      icon: <FaUsers className="w-6 h-6" />,
      color: "blue"
    }
  ];

  const locations = [
    {
      id: 1,
      name: "Downtown Flagship Store",
      location: "123 Main St, Downtown",
      type: "Retail",
      status: "Operational",
      revenue: "$45,000/month",
      teamSize: 8
    },
    {
      id: 2,
      name: "Mall Location",
      location: "456 Shopping Center",
      type: "Retail",
      status: "Operational",
      revenue: "$38,000/month",
      teamSize: 6
    },
    {
      id: 3,
      name: "Suburban Branch",
      location: "789 Suburban Plaza",
      type: "Retail",
      status: "Setup",
      revenue: "Pending",
      teamSize: 0
    }
  ];

  const opportunities = [
    {
      id: 1,
      property: "High-Traffic Corner Lot",
      location: "Downtown Business District",
      type: "Retail",
      potential: "High",
      price: "$3,500/month"
    },
    {
      id: 2,
      property: "Shopping Center Space",
      location: "Westside Mall",
      type: "Retail",
      potential: "Medium",
      price: "$2,800/month"
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <FaChartLine /> },
    { id: 'locations', label: 'Locations', icon: <FaStore /> },
    { id: 'opportunities', label: 'Opportunities', icon: <FaMapMarkerAlt /> }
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
          <h1 className="text-3xl font-bold text-white mb-2">Franchise Dashboard</h1>
          <p className="text-slate-400">Expand your franchise network and track performance</p>
        </div>
        <motion.button
          className="ms-btn flex items-center space-x-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FaPlus className="w-4 h-4" />
          <span>Add Location</span>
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
                  ? "bg-yellow-500/20 text-yellow-400"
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
              <h3 className="text-xl font-semibold text-white mb-4">Recent Locations</h3>
              <div className="space-y-4">
                {locations.map((location, index) => (
                  <motion.div
                    key={location.id}
                    className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                        <FaStore className="w-6 h-6 text-yellow-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{location.name}</h4>
                        <p className="text-sm text-slate-400">{location.location}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
                            {location.type}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            location.status === 'Operational' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {location.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-medium text-white">{location.revenue}</p>
                        <p className="text-sm text-slate-400">{location.teamSize} team members</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all">
                          <FaEye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-yellow-400 hover:bg-yellow-500/10 rounded-lg transition-all">
                          <FaEdit className="w-4 h-4" />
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
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-yellow-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaPlus className="w-4 h-4 text-yellow-400" />
                </div>
                <h4 className="font-medium text-white mb-1">Add New Location</h4>
                <p className="text-sm text-slate-400">Expand your franchise network</p>
              </motion.button>

              <motion.button
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-green-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaHandshake className="w-4 h-4 text-green-400" />
                </div>
                <h4 className="font-medium text-white mb-1">Find Partners</h4>
                <p className="text-sm text-slate-400">Connect with property owners</p>
              </motion.button>

              <motion.button
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-cyan-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaGlobe className="w-4 h-4 text-cyan-400" />
                </div>
                <h4 className="font-medium text-white mb-1">Market Analysis</h4>
                <p className="text-sm text-slate-400">Research new markets</p>
              </motion.button>
            </div>
          </div>
        )}

        {activeTab === 'locations' && (
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">All Locations</h3>
            <p className="text-slate-400">Detailed location management interface coming soon...</p>
          </div>
        )}

        {activeTab === 'opportunities' && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">Expansion Opportunities</h3>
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
                    <div>
                      <h4 className="font-medium text-white">{opportunity.property}</h4>
                      <p className="text-sm text-slate-400">{opportunity.location}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
                          {opportunity.type}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          opportunity.potential === 'High' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {opportunity.potential} Potential
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-white">{opportunity.price}</p>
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
      </motion.div>
    </div>
  );
}
