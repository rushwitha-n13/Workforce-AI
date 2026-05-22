import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, ShieldCheck, UserCircle, Settings, ChevronRight, Briefcase, MapPin, IndianRupee, Clock, MessageSquare, Star } from 'lucide-react';
import ReviewModal from '../components/ReviewModal';

const WorkerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [applications, setApplications] = useState([]);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedAppForReview, setSelectedAppForReview] = useState(null);

  // Simple completion check for dashboard summary
  const getCompletionPercent = () => {
    const fields = ['name', 'age', 'gender', 'phone', 'village', 'city', 'district', 'state', 'pincode', 'about_me', 'profile_image'];
    let completed = fields.filter(f => user[f] && user[f] !== '').length;
    return Math.round((completed / fields.length) * 100);
  };

  const completion = getCompletionPercent();

  const fetchApplications = async () => {
    try {
      const res = await axios.get('http://localhost:8000/applications/my-applications');
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const openReview = (app) => {
    setSelectedAppForReview(app);
    setIsReviewOpen(true);
  };


  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 text-white md:pt-20 pb-20">
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="text-3xl font-black text-gradient mb-2">Worker Dashboard</h1>
            <p className="text-white/40 text-lg">Welcome back, {user?.name}. Your skills are in high demand!</p>
          </div>
          
          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-accent-amber/10 text-accent-amber px-4 py-2 rounded-xl border border-accent-amber/20 font-bold">
              <Award size={18} /> Trust Score: {user?.trust_score}/5.0
            </div>
            {user?.aadhaar_verified && (
              <div className="flex items-center gap-2 bg-accent-green/10 text-accent-green px-4 py-2 rounded-xl border border-accent-green/20 font-bold">
                <ShieldCheck size={18} /> Verified
              </div>
            )}
          </div>
        </div>

        {/* Profile Completion Alert */}
        {completion < 100 && (
          <Link to="/worker-profile" className="block glass-card border-primary-500/30 bg-primary-500/5 mb-12 group">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-primary-500/20 rounded-2xl flex items-center justify-center text-primary-400">
                  <UserCircle size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Complete Your Profile</h3>
                  <p className="text-white/40">Finish your profile to get discovered by 5x more employers.</p>
                </div>
              </div>
              <div className="flex items-center gap-6 w-full md:w-auto">
                <div className="flex-1 md:w-48 h-3 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary-500 transition-all duration-1000" style={{ width: `${completion}%` }} />
                </div>
                <span className="font-bold text-primary-400">{completion}%</span>
                <ChevronRight className="text-primary-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        )}

        
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Briefcase className="text-primary-400" /> Your Applications</h2>
        {applications.length === 0 ? (
          <div className="glass-card py-20 text-center">
            <Briefcase size={60} className="mx-auto mb-4 text-white/5" />
            <p className="text-white/40 font-bold text-xl">You haven't applied to any jobs yet.</p>
            <Link to="/" className="text-primary-400 hover:underline mt-2 inline-block">Find your first job</Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {applications.map(app => (
              <motion.div 
                key={app._id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card border-l-4 border-white/5 hover:border-primary-500/50 transition-all"
              >
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold">{app.job_title || 'General Worker'}</h3>
                      <span className={`px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        app.status === 'accepted' ? 'bg-accent-green/20 text-accent-green border-accent-green/20' :
                        app.status === 'rejected' ? 'bg-red-500/20 text-red-400 border-red-500/20' :
                        'bg-white/5 text-white/40 border-white/10'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-white/40 text-sm mb-4 font-medium">
                      <span className="flex items-center gap-1"><MapPin size={14} /> {app.job_location}</span>
                      <span className="flex items-center gap-1"><IndianRupee size={14} /> {app.job_salary}</span>
                      <span className="flex items-center gap-1"><Clock size={14} /> Applied {new Date(app.applied_at).toLocaleDateString()}</span>
                    </div>
                    
                    {app.employer_response && (
                      <div className="bg-primary-500/5 border border-primary-500/20 p-4 rounded-2xl flex gap-3">
                        <MessageSquare className="text-primary-400 shrink-0" size={18} />
                        <div>
                          <div className="text-[10px] font-black uppercase text-primary-400 mb-1">Employer Message</div>
                          <p className="text-sm text-white/70 italic">"{app.employer_response}"</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex md:flex-col justify-end gap-2 shrink-0">
                    {app.status === 'accepted' && (
                      <button className="btn-gradient px-6 py-2 rounded-xl text-xs font-black">Call Employer</button>
                    )}
                    {app.status === 'completed' && (
                      <button 
                        onClick={() => openReview(app)}
                        className="bg-accent-amber/20 text-accent-amber border border-accent-amber/30 px-6 py-2 rounded-xl text-xs font-black hover:bg-accent-amber/30 transition-colors flex items-center gap-2"
                      >
                        <Star size={14} className="fill-current" /> Rate Employer
                      </button>
                    )}
                    <button className="btn-glass px-6 py-2 rounded-xl text-xs">View Job</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </main>

      {selectedAppForReview && (
        <ReviewModal 
          isOpen={isReviewOpen}
          onClose={() => setIsReviewOpen(false)}
          revieweeId={selectedAppForReview.employer_id || 'unknown'} 
          jobId={selectedAppForReview.job_id}
          onReviewSubmitted={fetchApplications}
        />
      )}
    </div>

  );
};

export default WorkerDashboard;
