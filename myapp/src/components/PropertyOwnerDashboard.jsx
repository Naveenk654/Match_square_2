import { useState } from "react";
import { motion } from "framer-motion";
import { FaBuilding, FaChartLine, FaUsers, FaMapMarkerAlt, FaPlus, FaEye, FaEdit, FaTrash } from "react-icons/fa";

export default function PropertyOwnerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: "Total Properties",
      value: "12",
      change: "+2",
      changeType: "positive",
      icon: <FaBuilding className="w-6 h-6" />,
      color: "blue"
    },
    {
      title: "Active Listings",
      value: "8",
      change: "+1",
      changeType: "positive",
      icon: <FaEye className="w-6 h-6" />,
      color: "green"
    },
    {
      title: "Total Views",
      value: "1,247",
      change: "+12%",
      changeType: "positive",
      icon: <FaChartLine className="w-6 h-6" />,
      color: "cyan"
    },
    {
      title: "Interested Tenants",
      value: "23",
      change: "+5",
      changeType: "positive",
      icon: <FaUsers className="w-6 h-6" />,
      color: "yellow"
    }
  ];

  const recentProperties = [
    {
      id: 1,
      name: "Downtown Office Space",
      location: "123 Main St, Downtown",
      type: "Office",
      status: "Active",
      views: 156,
      price: "$2,500/month"
    },
    {
      id: 2,
      name: "Retail Storefront",
      location: "456 Commerce Ave",
      type: "Retail",
      status: "Active",
      views: 89,
      price: "$3,200/month"
    },
    {
      id: 3,
      name: "Warehouse Space",
      location: "789 Industrial Blvd",
      type: "Industrial",
      status: "Pending",
      views: 45,
      price: "$4,800/month"
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <FaChartLine /> },
    { id: 'properties', label: 'Properties', icon: <FaBuilding /> },
    { id: 'analytics', label: 'Analytics', icon: <FaMapMarkerAlt /> }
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
          <h1 className="text-3xl font-bold text-white mb-2">Property Owner Dashboard</h1>
          <p className="text-slate-400">Manage your properties and track performance</p>
        </div>
        <motion.button
          className="ms-btn flex items-center space-x-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FaPlus className="w-4 h-4" />
          <span>Add Property</span>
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
                  ? "bg-blue-500/20 text-blue-400"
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
              <h3 className="text-xl font-semibold text-white mb-4">Recent Properties</h3>
              <div className="space-y-4">
                {recentProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700/50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <FaBuilding className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{property.name}</h4>
                        <p className="text-sm text-slate-400">{property.location}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
                            {property.type}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            property.status === 'Active' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {property.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-medium text-white">{property.price}</p>
                        <p className="text-sm text-slate-400">{property.views} views</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all">
                          <FaEye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-yellow-400 hover:bg-yellow-500/10 rounded-lg transition-all">
                          <FaEdit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                          <FaTrash className="w-4 h-4" />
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
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaPlus className="w-4 h-4 text-blue-400" />
                </div>
                <h4 className="font-medium text-white mb-1">List New Property</h4>
                <p className="text-sm text-slate-400">Add a new property to your portfolio</p>
              </motion.button>

              <motion.button
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-green-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaChartLine className="w-4 h-4 text-green-400" />
                </div>
                <h4 className="font-medium text-white mb-1">View Analytics</h4>
                <p className="text-sm text-slate-400">Check performance metrics</p>
              </motion.button>

              <motion.button
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-cyan-500/50 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-3">
                  <FaUsers className="w-4 h-4 text-cyan-400" />
                </div>
                <h4 className="font-medium text-white mb-1">Manage Tenants</h4>
                <p className="text-sm text-slate-400">Review applications and inquiries</p>
              </motion.button>
            </div>
          </div>
        )}

        {activeTab === 'properties' && (
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">All Properties</h3>
            <p className="text-slate-400">Detailed property management interface coming soon...</p>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Analytics</h3>
            <p className="text-slate-400">Advanced analytics and reporting coming soon...</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
