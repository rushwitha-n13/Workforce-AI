import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  Wheat, Tractor, Sprout, CloudRain, Droplets, 
  Wind, Sun, Users, MapPin, Search, Filter, 
  ArrowRight, Briefcase, Star, Info, LayoutGrid
} from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const FARMING_CATEGORIES = [
  { name: 'Farm Labourer', icon: <Users size={32} />, color: 'bg-orange-500' },
  { name: 'Tractor Driver', icon: <Tractor size={32} />, color: 'bg-blue-500' },
  { name: 'Harvester Operator', icon: <LayoutGrid size={32} />, color: 'bg-red-500' },
  { name: 'Irrigation Worker', icon: <CloudRain size={32} />, color: 'bg-cyan-500' },
  { name: 'Dairy Worker', icon: <Droplets size={32} />, color: 'bg-indigo-500' },
  { name: 'Organic Farming', icon: <Sprout size={32} />, color: 'bg-green-500' },
];

const FarmingDashboard = () => {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFarmingJobs = async () => {
      try {
        // In a real app, filter by category 'Farming' or similar
        const res = await axios.get('http://localhost:8000/jobs/');
        setJobs(res.data.slice(0, 4)); // Just some demo jobs
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFarmingJobs();
  }, []);

  return (
    <div className="min-h-screen bg-emerald-950 text-white md:pt-20 pb-20 selection:bg-emerald-500/30">
      <Navbar />
      
      {/* Rural-Friendly Header */}
      <section className="bg-gradient-to-b from-emerald-900 to-emerald-950 pt-12 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-black mb-4">Ram-Ram, {user?.name}! 🙏</h1>
              <p className="text-emerald-200/60 text-xl max-w-xl">
                Find the best farming work near you. Trusted by thousands of farmers across the state.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 text-center min-w-[150px]">
                <Sun className="mx-auto mb-2 text-yellow-400" size={32} />
                <div className="text-2xl font-bold">32°C</div>
                <div className="text-xs uppercase font-bold tracking-widest opacity-40">Clear Skies</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 text-center min-w-[150px]">
                <Wheat className="mx-auto mb-2 text-orange-400" size={32} />
                <div className="text-2xl font-bold">Kharif</div>
                <div className="text-xs uppercase font-bold tracking-widest opacity-40">Current Season</div>
              </div>
            </div>
          </div>

          {/* Large Search Box */}
          <div className="bg-white p-2 rounded-[2.5rem] flex flex-col md:flex-row gap-2 shadow-2xl shadow-emerald-950/50">
            <div className="flex-1 flex items-center px-6">
              <Search className="text-emerald-900/40" size={24} />
              <input type="text" placeholder="Type job name (e.g. Tractor, Labour)" className="w-full py-5 px-4 text-emerald-900 font-bold text-lg focus:outline-none placeholder:text-emerald-900/20" />
            </div>
            <div className="h-10 w-px bg-emerald-100 hidden md:block self-center" />
            <div className="flex-1 flex items-center px-6">
              <MapPin className="text-emerald-900/40" size={24} />
              <input type="text" placeholder="Your Village/City" className="w-full py-5 px-4 text-emerald-900 font-bold text-lg focus:outline-none placeholder:text-emerald-900/20" />
            </div>
            <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-12 py-5 rounded-[2rem] transition-all text-lg flex items-center justify-center gap-2">
              Find Jobs <ArrowRight />
            </button>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 -mt-10">
        {/* Category Grid - Rural Friendly (Large Icons) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {FARMING_CATEGORIES.map((cat, i) => (
            <motion.div 
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-emerald-900/50 backdrop-blur-xl border border-white/5 p-8 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 hover:bg-emerald-800/50 cursor-pointer transition-all hover:-translate-y-2 group shadow-lg"
            >
              <div className={`${cat.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <span className="font-bold text-center text-emerald-100">{cat.name}</span>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content: Jobs */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-black flex items-center gap-3"><Wheat className="text-orange-400" /> Jobs For You</h2>
              <button className="text-emerald-400 font-bold flex items-center gap-1">See All <ArrowRight size={18} /></button>
            </div>

            {loading ? (
              <div className="animate-pulse space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="h-40 bg-white/5 rounded-[2rem]" />)}
              </div>
            ) : (
              <div className="grid gap-6">
                {jobs.map(job => (
                  <FarmingJobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar: Profile Summary & Tips */}
          <div className="space-y-8">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] text-center">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 bg-emerald-500 rounded-full blur-xl opacity-20" />
                <img src={user?.profile_image || "https://via.placeholder.com/150"} className="w-full h-full rounded-full object-cover border-4 border-emerald-500/50 relative z-10" />
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2 rounded-full z-20 border-4 border-emerald-950">
                  <Star fill="white" size={16} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-1">{user?.name}</h3>
              <p className="text-emerald-200/40 mb-6 font-bold uppercase tracking-widest text-xs">Certified Organic Farmer</p>
              
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="bg-white/5 p-4 rounded-2xl">
                  <div className="text-2xl font-black text-emerald-400">12</div>
                  <div className="text-[10px] uppercase font-black opacity-40">Completed</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl">
                  <div className="text-2xl font-black text-emerald-400">4.9</div>
                  <div className="text-[10px] uppercase font-black opacity-40">Rating</div>
                </div>
              </div>
              
              <button className="btn-gradient w-full py-4 text-sm font-bold">Update My Skills</button>
            </div>

            <div className="bg-orange-500/10 border border-orange-500/20 p-8 rounded-[2.5rem]">
              <h3 className="text-xl font-bold text-orange-400 mb-4 flex items-center gap-2"><Info /> Farming Tip</h3>
              <p className="text-orange-200/60 leading-relaxed italic">
                "Kharif sowing is at its peak. Ensure your irrigation system is checked before the heavy rains start. Organic pesticides are in high demand this week."
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const FarmingJobCard = ({ job }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="bg-white/[0.03] backdrop-blur-md border border-white/10 p-8 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-8 group hover:border-emerald-500/30 transition-all"
    >
      <div className="flex gap-6 items-center flex-1">
        <div className="w-20 h-20 bg-emerald-500/20 rounded-3xl flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shadow-lg">
          <Briefcase size={32} />
        </div>
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-2xl font-black">{job.title || 'Farm Labourer Needed'}</h3>
            <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-black uppercase">Urgent</span>
          </div>
          <div className="flex flex-wrap gap-4 text-emerald-100/60 font-bold">
            <span className="flex items-center gap-1"><MapPin size={16} /> {job.location || 'Surat, Gujarat'}</span>
            <span className="flex items-center gap-1 font-black text-emerald-400">₹{job.salary || '800'}/Day</span>
            <span className="flex items-center gap-1"><Wheat size={16} /> {job.category || 'Cotton Farm'}</span>
          </div>
        </div>
      </div>
      <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-10 py-5 rounded-2xl transition-all shadow-lg shadow-emerald-950/20 active:scale-95 w-full md:w-auto">
        Apply Now
      </button>
    </motion.div>
  );
};

export default FarmingDashboard;
