import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaFilter, FaMapMarkerAlt, FaBuilding, FaBed, FaBath, FaRulerCombined, FaHeart, FaShare, FaEye } from "react-icons/fa";

const sampleProperties = [
  {
    id: 1,
    title: "Modern Downtown Office Space",
    location: "123 Main Street, Downtown",
    price: "$2,500/month",
    area: "1,200 sqft",
    type: "Office",
    bedrooms: 0,
    bathrooms: 2,
    status: "Available",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
    views: 156,
    featured: true
  },
  {
    id: 2,
    title: "Retail Storefront in Prime Location",
    location: "456 Commerce Avenue",
    price: "$3,200/month",
    area: "800 sqft",
    type: "Retail",
    bedrooms: 0,
    bathrooms: 1,
    status: "Available",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
    views: 89,
    featured: false
  },
  {
    id: 3,
    title: "Industrial Warehouse Space",
    location: "789 Industrial Boulevard",
    price: "$4,800/month",
    area: "5,000 sqft",
    type: "Industrial",
    bedrooms: 0,
    bathrooms: 1,
    status: "Available",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop",
    views: 45,
    featured: false
  },
  {
    id: 4,
    title: "Cozy Restaurant Space",
    location: "321 Food Court Plaza",
    price: "$2,800/month",
    area: "1,500 sqft",
    type: "Restaurant",
    bedrooms: 0,
    bathrooms: 2,
    status: "Available",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
    views: 234,
    featured: true
  },
  {
    id: 5,
    title: "Medical Office Suite",
    location: "654 Health Center Drive",
    price: "$3,500/month",
    area: "2,000 sqft",
    type: "Medical",
    bedrooms: 0,
    bathrooms: 3,
    status: "Available",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
    views: 67,
    featured: false
  },
  {
    id: 6,
    title: "Tech Startup Office",
    location: "987 Innovation Hub",
    price: "$1,800/month",
    area: "900 sqft",
    type: "Office",
    bedrooms: 0,
    bathrooms: 1,
    status: "Available",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop",
    views: 123,
    featured: false
  }
];

const propertyTypes = ["All", "Office", "Retail", "Industrial", "Restaurant", "Medical"];

export default function PropertyListing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");

  const filteredProperties = sampleProperties
    .filter(property => 
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(property => selectedType === "All" || property.type === selectedType)
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return parseFloat(a.price.replace(/[^0-9.]/g, "")) - parseFloat(b.price.replace(/[^0-9.]/g, ""));
        case "price-high":
          return parseFloat(b.price.replace(/[^0-9.]/g, "")) - parseFloat(a.price.replace(/[^0-9.]/g, ""));
        case "views":
          return b.views - a.views;
        default:
          return b.featured - a.featured;
      }
    });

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
          <h1 className="text-3xl font-bold text-white mb-2">Explore Properties</h1>
          <p className="text-slate-400">Find the perfect space for your business</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg transition-all ${
              viewMode === "grid" 
                ? "bg-blue-500/20 text-blue-400" 
                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-all ${
              viewMode === "list" 
                ? "bg-blue-500/20 text-blue-400" 
                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="ms-card p-6"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="ms-input w-full pl-10"
            />
          </div>

          {/* Property Type Filter */}
          <div className="flex items-center space-x-2">
            <FaFilter className="text-slate-400 w-4 h-4" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="ms-input bg-slate-800/50"
            >
              {propertyTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="ms-input bg-slate-800/50"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="views">Most Viewed</option>
          </select>
        </div>
      </motion.div>

      {/* Results Count */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex items-center justify-between"
      >
        <p className="text-slate-400">
          Showing {filteredProperties.length} of {sampleProperties.length} properties
        </p>
      </motion.div>

      {/* Property Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className={`grid gap-6 ${
          viewMode === "grid" 
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
            : "grid-cols-1"
        }`}
      >
        <AnimatePresence>
          {filteredProperties.map((property, index) => (
            <motion.div
              key={property.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`ms-card overflow-hidden ${
                viewMode === "list" ? "flex" : ""
              }`}
              whileHover={{ y: -4 }}
            >
              {/* Property Image */}
              <div className={`relative ${viewMode === "list" ? "w-64 h-48" : "h-48"}`}>
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                {property.featured && (
                  <div className="absolute top-3 left-3 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                    Featured
                  </div>
                )}
                <div className="absolute top-3 right-3 flex space-x-2">
                  <button className="w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all">
                    <FaHeart className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all">
                    <FaShare className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Property Details */}
              <div className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white mb-2">{property.title}</h3>
                  <span className="text-2xl font-bold text-blue-400">{property.price}</span>
                </div>
                
                <div className="flex items-center text-slate-400 mb-4">
                  <FaMapMarkerAlt className="w-4 h-4 mr-2" />
                  <span className="text-sm">{property.location}</span>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center text-slate-400">
                    <FaBuilding className="w-4 h-4 mr-2" />
                    <span className="text-sm">{property.type}</span>
                  </div>
                  <div className="flex items-center text-slate-400">
                    <FaRulerCombined className="w-4 h-4 mr-2" />
                    <span className="text-sm">{property.area}</span>
                  </div>
                  <div className="flex items-center text-slate-400">
                    <FaEye className="w-4 h-4 mr-2" />
                    <span className="text-sm">{property.views} views</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm bg-green-500/20 text-green-400 px-2 py-1 rounded">
                    {property.status}
                  </span>
                  <motion.button
                    className="ms-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* No Results */}
      {filteredProperties.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaSearch className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">No properties found</h3>
          <p className="text-slate-400">Try adjusting your search criteria</p>
        </motion.div>
      )}
    </div>
  );
}
