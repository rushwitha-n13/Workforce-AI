import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Briefcase, ShieldCheck, AlertTriangle, 
  Trash2, CheckCircle, BarChart3, PieChart, 
  Activity, Search, Filter, ArrowUpRight, ArrowDownRight,
  UserPlus, UserMinus, ShieldAlert, Settings
} from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // overview, users, jobs
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchData = async () => {
    try {
      const [statsRes, usersRes, jobsRes] = await Promise.all([
        axios.get('http://localhost:8000/admin/stats'),
        axios.get('http://localhost:8000/admin/users'),
        axios.get('http://localhost:8000/admin/jobs')
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setJobs(jobsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleVerifyWorker = async (userId) => {
    try {
      await axios.patch(`http://localhost:8000/admin/verify-worker/${userId}`);
      setUsers(users.map(u => u._id === userId ? { ...u, aadhaar_verified: true } : u));
    } catch (err) { alert('Failed'); }
  };

  const handleDeleteJob = async (jobId) => {
    if (window.confirm('Remove this job permanently?')) {
      try {
        await axios.delete(`http://localhost:8000/admin/jobs/${jobId}`);
        setJobs(jobs.filter(j => j._id !== jobId));
      } catch (err) { alert('Failed'); }
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white md:pt-20 pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-black text-gradient mb-2">System Admin</h1>
            <p className="text-white/40 text-lg">Overseeing the Workforce AI ecosystem.</p>

          </div>
          <div className="flex gap-3">
            <button className="btn-glass px-6 py-3 rounded-2xl flex items-center gap-2 font-bold">
              <Settings size={20} /> System Config
            </button>
            <button className="btn-gradient px-6 py-3 rounded-2xl flex items-center gap-2 font-bold shadow-lg shadow-primary-500/20">
              <ShieldAlert size={20} /> Security Logs
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Users', value: stats?.total_users, icon: Users, color: 'text-primary-400', bg: 'bg-primary-500/10' },
            { label: 'Active Jobs', value: stats?.total_jobs, icon: Briefcase, color: 'text-accent-amber', bg: 'bg-accent-amber/10' },
            { label: 'Verified Workers', value: users.filter(u => u.aadhaar_verified).length, icon: ShieldCheck, color: 'text-accent-green', bg: 'bg-accent-green/10' },
            { label: 'Reports', value: stats?.fake_jobs, icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' }
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 border-white/5"
            >
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                <stat.icon size={24} />
              </div>
              <div className="text-3xl font-black mb-1">{stat.value || 0}</div>
              <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-8 mb-10 border-b border-white/5 pb-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {['overview', 'users', 'jobs'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-lg font-bold capitalize transition-all relative px-2 ${
                activeTab === tab ? 'text-white' : 'text-white/40 hover:text-white/60'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="tab-admin" className="absolute -bottom-[17px] left-0 right-0 h-1 bg-primary-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid md:grid-cols-3 gap-8">
              {/* Analytics Chart Placeholder */}
              <div className="md:col-span-2 glass-card h-[400px] flex flex-col justify-between p-8 overflow-hidden relative">
                <div className="flex justify-between items-center mb-8 relative z-10">
                  <h3 className="text-xl font-bold flex items-center gap-2"><Activity className="text-primary-400" /> Platform Growth</h3>
                  <div className="flex gap-2">
                    <button className="bg-white/5 px-4 py-1.5 rounded-lg text-xs font-bold">Week</button>
                    <button className="bg-primary-500 px-4 py-1.5 rounded-lg text-xs font-bold">Month</button>
                  </div>
                </div>
                {/* Visual Chart Mockup */}
                <div className="flex-1 flex items-end gap-2 px-4 relative z-10">
                  {[40, 60, 35, 90, 55, 75, 45, 85, 65, 95, 50, 100].map((h, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.05 }}
                      className="flex-1 bg-primary-500/20 hover:bg-primary-500 transition-all rounded-t-lg group relative"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-dark-950 px-2 py-1 rounded text-[10px] font-black opacity-0 group-hover:opacity-100 transition-opacity">
                        {h * 12}
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary-500/10 to-transparent pointer-events-none" />
              </div>

              {/* Stat Cards Side */}
              <div className="space-y-6">
                <div className="glass-card p-6 bg-gradient-to-br from-accent-green/10 to-transparent">
                  <div className="flex justify-between items-center mb-6">
                    <div className="text-[10px] font-black uppercase text-accent-green tracking-widest">Active Workers</div>
                    <div className="flex items-center text-accent-green font-bold text-xs"><ArrowUpRight size={14} /> +24%</div>
                  </div>
                  <div className="text-2xl font-black mb-2">{stats?.workers}</div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-accent-green w-[75%]" />
                  </div>
                </div>
                <div className="glass-card p-6 bg-gradient-to-br from-accent-amber/10 to-transparent">
                  <div className="flex justify-between items-center mb-6">
                    <div className="text-[10px] font-black uppercase text-accent-amber tracking-widest">Employers</div>
                    <div className="flex items-center text-accent-amber font-bold text-xs"><ArrowUpRight size={14} /> +8%</div>
                  </div>
                  <div className="text-2xl font-black mb-2">{stats?.employers}</div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-accent-amber w-[40%]" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'users' && (
            <motion.div key="users" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="flex justify-between items-center mb-6">
                <div className="relative w-full max-w-xl">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search users by name or email..." 
                    className="glass-input pl-12"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <button className="btn-glass p-3 rounded-xl"><Filter size={20} /></button>
                </div>
              </div>

              <div className="glass-card overflow-x-auto p-0">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-[10px] uppercase font-black text-white/40 tracking-widest">
                      <th className="px-8 py-6">User</th>
                      <th className="px-8 py-6">Role</th>
                      <th className="px-8 py-6">Verification</th>
                      <th className="px-8 py-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase())).map((u) => (
                      <tr key={u._id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <img src={u.profile_image || "https://via.placeholder.com/150"} className="w-10 h-10 rounded-xl object-cover" />
                            <div>
                              <div className="font-bold">{u.name}</div>
                              <div className="text-xs text-white/30">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${u.role === 'worker' ? 'text-primary-400 bg-primary-500/10' : 'text-accent-amber bg-accent-amber/10'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          {u.role === 'worker' && (
                            u.aadhaar_verified ? (
                              <span className="flex items-center gap-1 text-accent-green text-xs font-bold"><CheckCircle size={14} /> Verified</span>
                            ) : (
                              <button onClick={() => handleVerifyWorker(u._id)} className="text-primary-400 text-xs font-bold hover:underline">Verify Now</button>
                            )
                          )}
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button className="p-2 text-white/20 hover:text-red-400 transition-colors">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'jobs' && (
            <motion.div key="jobs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid md:grid-cols-2 gap-6">
              {jobs.map(job => (
                <div key={job._id} className="glass-card flex justify-between items-center group">
                  <div className="flex gap-4 items-center">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${job.is_fake ? 'bg-red-500/10 text-red-400' : 'bg-primary-500/10 text-primary-400'}`}>
                      <Briefcase size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold">{job.title}</h3>
                      <div className="flex gap-3 text-[10px] font-black uppercase text-white/30 mt-1">
                        <span>{job.category}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {job.is_fake && (
                      <span className="bg-red-500/10 text-red-400 text-[10px] font-black uppercase px-2 py-1 rounded border border-red-500/20">Flagged Fake</span>
                    )}
                    <button onClick={() => handleDeleteJob(job._id)} className="p-3 text-white/20 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminDashboard;
