import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, MapPin, ChevronDown, Briefcase, IndianRupee, 
  ArrowRight, CheckCircle2, ShieldCheck, Users, Zap, Heart, 
  Globe, Filter, X
} from 'lucide-react';
import TopNav from '../components/TopNav';
import { JOBS_BY_CATEGORY } from '../data/jobs';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';



const categoryIcons = {
  'Electrician': '⚡',
  'Plumber': '🔧',
  'Carpenter': '🪚',
  'Mason': '🧱',
  'Farmer': '🌾',
  'Tractor Driver': '🚜',
  'Beautician': '💅',
  'Driver': '🚗',
  'Mechanic': '⚙️',
  'Construction Worker': '🏗️'
};

const GUJARAT_LOCATIONS = [
  'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 
  'Jamnagar', 'Gandhinagar', 'Junagadh', 'Navsari', 'Anand',
  'Morbi', 'Bharuch', 'Bhuj', 'Vapi', 'Ankleshwar'
];

const Home = () => {
  const { user } = useContext(AuthContext);
  const [searchValue, setSearchValue] = useState('');
  const [locationValue, setLocationValue] = useState('');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [displayedJobs, setDisplayedJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Load jobs from backend
  const fetchJobs = async (params = {}) => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8000/jobs/', { params });
      // Map MongoDB _id to id for the frontend
      const fetchedJobs = res.data.map(job => ({ ...job, id: job._id }));
      if (Object.keys(params).length === 0) {
        setDisplayedJobs(fetchedJobs);
      }
      setFilteredJobs(fetchedJobs);
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs({
      query: searchValue || undefined,
      location: locationValue || undefined,
      category: selectedCategory || undefined
    });
  };

  // Handle category select
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    fetchJobs({
      query: searchValue || undefined,
      location: locationValue || undefined,
      category: category
    });
    setShowCategoryDropdown(false);
  };

  // Handle apply job
  const handleApplyJob = (job) => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/job-details/${job.id}`, { state: { job } });
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white pt-20">
      <TopNav />
      
      {/* Background Decor */}
      <div className="fixed top-[40%] right-[-10%] w-[40%] h-[40%] bg-secondary-600/10 blur-[120px] -z-10 rounded-full" />

      {/* Hero Section */}
      <section className="relative py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-black mb-4">
              <span className="text-gradient">Find Your Next Job</span>
            </h1>
            <p className="text-white/60 text-lg">Browse and apply to thousands of jobs in your area</p>
          </motion.div>

          {/* Search & Filter Bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSearch}
            className="glass-card p-4 flex flex-col md:flex-row gap-3 mb-8"
          >
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-primary-400 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search jobs (e.g. Electrician, Plumber)"
                className="w-full bg-transparent border-none py-4 pl-12 pr-4 focus:ring-0 text-base placeholder-white/30"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>

            {/* Location Dropdown */}
            <div className="relative md:border-l border-white/10 flex-1">
              <button
                type="button"
                onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                className="flex items-center justify-between w-full px-4 py-4 bg-transparent border-none hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-white/40" />
                  <span className="text-white/70">{locationValue || 'All Locations'}</span>
                </div>
                <ChevronDown size={18} className={`transition-transform text-white/40 ${showLocationDropdown ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showLocationDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-full left-0 mb-2 w-56 bg-dark-900 border border-white/10 rounded-xl shadow-xl z-50 max-h-[148px] overflow-y-auto"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setLocationValue('');
                        fetchJobs({
                          query: searchValue || undefined,
                          category: selectedCategory || undefined
                        });
                        setShowLocationDropdown(false);
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-white/5 transition-colors border-b border-white/10 flex items-center gap-2"
                    >
                      <MapPin size={16} />
                      <span>All Locations</span>
                    </button>
                    {GUJARAT_LOCATIONS.map(loc => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => {
                          setLocationValue(loc);
                          fetchJobs({
                            query: searchValue || undefined,
                            location: loc,
                            category: selectedCategory || undefined
                          });
                          setShowLocationDropdown(false);
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-white/5 transition-colors flex items-center gap-3 border-b border-white/5 ${
                          locationValue === loc ? 'bg-primary-500/20 text-primary-400' : ''
                        }`}
                      >
                        <MapPin size={16} className="text-white/40" />
                        <span>{loc}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Category Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                className="flex items-center gap-2 px-4 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Filter size={18} />
                <span className="hidden sm:inline">{selectedCategory || 'All Categories'}</span>
                <ChevronDown size={18} className={`transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} />
              </button>

              {/* Category Dropdown Menu */}
              <AnimatePresence>
                {showCategoryDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-full left-0 mb-2 w-56 bg-dark-900 border border-white/10 rounded-xl shadow-xl z-50 max-h-[148px] overflow-y-auto"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory(null);
                        fetchJobs({
                          query: searchValue || undefined,
                          location: locationValue || undefined
                        });
                        setShowCategoryDropdown(false);
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-white/5 transition-colors border-b border-white/10 flex items-center gap-2"
                    >
                      <Filter size={16} />
                      <span>All Categories</span>
                    </button>
                    {Object.keys(JOBS_BY_CATEGORY).map(category => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => handleCategorySelect(category)}
                        className={`w-full px-4 py-3 text-left hover:bg-white/5 transition-colors flex items-center gap-3 border-b border-white/5 ${
                          selectedCategory === category ? 'bg-primary-500/20 text-primary-400' : ''
                        }`}
                      >
                        <span className="text-xl">{categoryIcons[category]}</span>
                        <span>{category}</span>
                        <span className="text-white/40 text-sm ml-auto">{JOBS_BY_CATEGORY[category].length}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="submit"
              className="btn-gradient px-8 py-4 whitespace-nowrap flex items-center gap-2 justify-center"
            >
              <Search size={18} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </motion.form>



          {/* Info Message */}
          {selectedCategory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between bg-primary-500/10 border border-primary-500/20 rounded-xl p-4 mb-8"
            >
              <span className="text-sm">Showing <span className="font-bold text-primary-400">{filteredJobs.length}</span> jobs in <span className="font-bold">{selectedCategory}</span></span>
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setFilteredJobs(displayedJobs);
                }}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Jobs Grid */}
      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredJobs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card text-center py-20"
            >
              <Briefcase size={60} className="mx-auto mb-4 text-white/10" />
              <p className="text-white/40 font-bold text-lg">No jobs found matching your criteria</p>
              <button
                onClick={() => {
                  setSearchValue('');
                  setSelectedCategory(null);
                  setFilteredJobs(displayedJobs);
                }}
                className="btn-gradient mt-6 px-6 py-3"
              >
                View All Jobs
              </button>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass-card flex flex-col justify-between hover:border-primary-500/50 transition-all group"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1 group-hover:text-primary-400 transition-colors">{job.title}</h3>
                        <p className="text-white/60 text-sm flex items-center gap-1">
                          <Globe size={14} />
                          {job.company}
                        </p>
                      </div>
                      <div className="flex flex-col items-end shrink-0 ml-2 gap-2">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                          job.type === 'Full-time' ? 'bg-accent-green/20 text-accent-green border-accent-green/20' :
                          job.type === 'Contract' ? 'bg-accent-amber/20 text-accent-amber border-accent-amber/20' :
                          'bg-primary-500/20 text-primary-400 border-primary-500/20'
                        }`}>
                          {job.type}
                        </span>
                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border bg-white/5 text-white/60 border-white/10">
                          {job.category}
                        </span>
                      </div>
                    </div>

                    {/* Details */}
                    <p className="text-white/40 text-sm mb-4 line-clamp-2">{job.description}</p>

                    {/* Metadata */}
                    <div className="flex flex-wrap gap-3 text-white/60 text-sm mb-6">
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1 font-bold text-white">
                        <IndianRupee size={14} />
                        {job.salary}
                      </div>
                    </div>
                  </div>

                  {/* Apply Button */}
                  <button
                    onClick={() => handleApplyJob(job)}
                    className="w-full btn-gradient py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-bold group-hover:shadow-lg group-hover:shadow-primary-500/50 transition-all"
                  >
                    <span>Apply Now</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trust & Safety Section */}
      <section className="py-20 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card bg-gradient-to-br from-primary-600/10 to-secondary-600/10 border-primary-500/20 flex flex-col md:flex-row gap-12 items-center p-12">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-accent-green mb-6 bg-accent-green/10 px-4 py-1 rounded-full border border-accent-green/20">
                <ShieldCheck size={20} />
                <span className="font-bold text-sm">SECURE PLATFORM</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">Your Trust is Our <br /><span className="text-gradient">Top Priority</span></h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-2 flex items-center gap-2"><CheckCircle2 size={16} className="text-primary-400" /> Verified Users</h4>
                  <p className="text-white/40 text-sm">Every profile is manually verified to ensure platform quality.</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2 flex items-center gap-2"><CheckCircle2 size={16} className="text-primary-400" /> Secure Platform</h4>
                  <p className="text-white/40 text-sm">Your data is protected with industry-standard encryption.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-12 pb-6 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center text-white/40 text-sm">
          © 2026 Workforce AI Platform. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;

