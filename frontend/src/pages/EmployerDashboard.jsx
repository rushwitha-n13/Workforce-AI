import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Briefcase, MapPin, Users, Trash2, Edit2, 
  Search, Filter, ChevronRight, AlertCircle, CheckCircle2,
  Clock, IndianRupee, Zap, TrendingUp
} from 'lucide-react';
import axios from 'axios';
import TopNav from '../components/TopNav';
import { Link } from 'react-router-dom';

const EmployerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('jobs'); // 'jobs', 'workers', 'applicants'
  const [jobs, setJobs] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [workerSearch, setWorkerSearch] = useState({ skill: '', radius: 50 });

  const fetchMyJobs = async () => {
    try {
      const res = await axios.get('http://localhost:8000/jobs/my-jobs');
      setJobs(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchWorkers = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/auth/workers?skill=${workerSearch.skill}&radius=${workerSearch.radius}`);
      setWorkers(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    setLoading(true);
    if (activeTab === 'jobs') fetchMyJobs().finally(() => setLoading(false));
    if (activeTab === 'workers') fetchWorkers().finally(() => setLoading(false));
    // Applicants logic would go here
    if (activeTab === 'applicants') setLoading(false);
  }, [activeTab]);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this job?')) {
      try {
        await axios.delete(`http://localhost:8000/jobs/${id}`);
        setJobs(jobs.filter(job => job._id !== id));
      } catch (err) { alert('Failed'); }
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white md:pt-20 pb-20">
      <TopNav />
      
      <main className="max-w-7xl mx-auto px-6 pt-12">
        {/* Analytics Section */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="md:col-span-2">
            <h1 className="text-3xl font-black text-gradient mb-2">Employer Hub</h1>
            <p className="text-white/40 text-lg">Manage your workforce and hiring efficiency.</p>
          </div>
          <div className="glass-card p-6 bg-primary-500/5 border-primary-500/20">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center text-primary-400">
                <TrendingUp size={20} />
              </div>
              <span className="text-accent-green text-xs font-black">+12%</span>
            </div>
            <div className="text-3xl font-black mb-1">128</div>
            <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Profile Views</div>
          </div>
          <div className="glass-card p-6 bg-accent-amber/5 border-accent-amber/20">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-accent-amber/20 rounded-xl flex items-center justify-center text-accent-amber">
                <Users size={20} />
              </div>
              <span className="text-accent-amber text-xs font-black">Hot</span>
            </div>
            <div className="text-3xl font-black mb-1">42</div>
            <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Active Applicants</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-8 mb-10 border-b border-white/5 pb-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {['jobs', 'workers', 'applicants'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-lg font-bold capitalize transition-all relative px-2 ${
                activeTab === tab ? 'text-white' : 'text-white/40 hover:text-white/60'
              }`}
            >
              {tab} Postings
              {activeTab === tab && (
                <motion.div layoutId="tab" className="absolute -bottom-[17px] left-0 right-0 h-1 bg-primary-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'jobs' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} key="jobs">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
                <div className="relative flex-1 w-full max-w-xl group">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary-400 transition-colors" size={20} />
                  <input type="text" placeholder="Search your postings..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="glass-input pl-14" />
                </div>
                <Link to="/post-job" className="btn-gradient px-8 py-4 rounded-2xl flex items-center gap-2 font-bold whitespace-nowrap">
                  <Plus size={20} /> Post New Job
                </Link>
              </div>
              
              <div className="grid gap-4">
                {jobs.map(job => (
                  <div key={job._id} className="glass-card hover:border-white/20 transition-all flex justify-between items-center group">
                    <Link to={`/job-applications/${job._id}`} className="flex items-center gap-6 flex-1">
                      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white/20 group-hover:text-primary-400 transition-colors">
                        <Briefcase size={28} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-1">{job.title}</h3>
                        <div className="flex gap-4 text-xs font-bold text-white/40">
                          <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                          <span className="flex items-center gap-1"><IndianRupee size={14} /> {job.salary}</span>
                        </div>
                      </div>
                    </Link>

                    <div className="flex gap-2">
                      <Link to={`/edit-job/${job._id}`} className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors text-white/40 hover:text-white">
                        <Edit2 size={18} />
                      </Link>
                      <button onClick={() => handleDelete(job._id)} className="p-3 bg-white/5 rounded-xl hover:bg-red-500/20 transition-colors text-white/40 hover:text-red-400">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'workers' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} key="workers">
              <div className="grid md:grid-cols-4 gap-6 mb-12">
                <div className="md:col-span-2 relative group">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary-400 transition-colors" size={20} />
                  <input 
                    type="text" 
                    placeholder="Search by skill (e.g. Plumbing)..." 
                    value={workerSearch.skill}
                    onChange={(e) => setWorkerSearch(p => ({...p, skill: e.target.value}))}
                    className="glass-input pl-14" 
                  />
                </div>
                <div className="relative group">
                  <Filter className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30" size={20} />
                  <select 
                    value={workerSearch.radius}
                    onChange={(e) => setWorkerSearch(p => ({...p, radius: parseInt(e.target.value)}))}
                    className="glass-input pl-14 appearance-none"
                  >
                    <option value="10">Within 10 km</option>
                    <option value="50">Within 50 km</option>
                    <option value="100">Within 100 km</option>
                  </select>
                </div>
                <button onClick={fetchWorkers} className="btn-gradient py-4 rounded-2xl font-black">Search Workers</button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {workers.map(worker => (
                  <div key={worker._id} className="glass-card text-center group">
                    <div className="relative w-24 h-24 mx-auto mb-4">
                      <div className="absolute inset-0 bg-primary-500 rounded-full blur-xl opacity-20" />
                      <img src={worker.profile_image || "https://via.placeholder.com/150"} className="w-full h-full rounded-full object-cover border-2 border-white/10 relative z-10" />
                    </div>
                    <h3 className="text-xl font-bold mb-1">{worker.name}</h3>
                    <p className="text-white/40 text-sm mb-4">{worker.city}, {worker.state}</p>
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                      {worker.skills.slice(0, 2).map(s => (
                        <span key={s.name} className="text-[10px] font-black uppercase tracking-tighter bg-white/5 border border-white/10 px-2 py-1 rounded-md">{s.name}</span>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button className="btn-glass py-2 text-xs">View Bio</button>
                      <button className="btn-gradient py-2 text-xs font-black">Hire Now</button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'applicants' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} key="applicants" className="text-center py-20 glass-card">
              <Users className="mx-auto mb-6 text-white/10" size={60} />
              <h3 className="text-2xl font-bold mb-2 text-white/60">No Active Applicants</h3>
              <p className="text-white/20">Check back later when workers apply to your jobs.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};


export default EmployerDashboard;
