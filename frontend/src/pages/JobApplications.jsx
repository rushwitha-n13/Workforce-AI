import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Briefcase, CheckCircle2, XCircle, 
  Eye, MessageSquare, Phone, ArrowLeft, 
  Clock, Award, ExternalLink, ChevronRight
} from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const JobApplications = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);
  const [response, setResponse] = useState('');

  const fetchData = async () => {
    try {
      const [jobRes, appRes] = await Promise.all([
        axios.get(`http://localhost:8000/jobs/${id}`),
        axios.get(`http://localhost:8000/applications/job/${id}`)
      ]);
      setJob(jobRes.data);
      setApplicants(appRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleStatusUpdate = async (appId, status) => {
    try {
      await axios.patch(`http://localhost:8000/applications/${appId}/status?status=${status}`);
      setApplicants(applicants.map(a => a._id === appId ? { ...a, status } : a));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleSendResponse = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:8000/applications/${selectedApp._id}/response?response=${response}`);
      setApplicants(applicants.map(a => a._id === selectedApp._id ? { ...a, employer_response: response } : a));
      setResponse('');
      setSelectedApp(null);
      alert('Response sent!');
    } catch (err) {
      alert('Failed');
    }
  };

  const [workerReviews, setWorkerReviews] = useState([]);

  useEffect(() => {
    if (selectedApp) {
      axios.get(`http://localhost:8000/reviews/${selectedApp.worker_id}`)
        .then(res => setWorkerReviews(res.data))
        .catch(console.error);
    }
  }, [selectedApp]);

  return (
    <div className="min-h-screen bg-dark-950 text-white md:pt-20 pb-20">

      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 pt-12">
        <div className="flex items-center gap-4 mb-12">
          <button onClick={() => navigate(-1)} className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-black text-gradient mb-1">Applicants for "{job?.title}"</h1>
            <p className="text-white/40">Review candidates and manage their application status.</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => <div key={i} className="h-24 glass-card animate-pulse" />)}
          </div>
        ) : applicants.length === 0 ? (
          <div className="glass-card py-20 text-center text-white/20">
            <Users size={60} className="mx-auto mb-4" />
            <p className="text-xl font-bold">No applicants yet</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {applicants.map((app) => (
                <motion.div 
                  key={app._id}
                  layoutId={app._id}
                  onClick={() => setSelectedApp(app)}
                  className={`glass-card cursor-pointer transition-all border-l-4 ${
                    selectedApp?._id === app._id ? 'border-primary-500 bg-white/[0.07]' : 'border-transparent hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <img src={app.worker_image || "https://via.placeholder.com/150"} className="w-16 h-16 rounded-2xl object-cover" />
                      <div>
                        <h3 className="text-xl font-bold">{app.worker_name}</h3>
                        <div className="flex gap-4 text-xs font-bold text-white/40 mt-1">
                          <span className="bg-white/5 px-2 py-0.5 rounded uppercase tracking-widest">{app.status}</span>
                          <span className="flex items-center gap-1"><Clock size={12} /> {new Date(app.applied_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`transition-transform ${selectedApp?._id === app._id ? 'rotate-90 text-primary-400' : 'text-white/20'}`} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sidebar: Candidate Detail */}
            <AnimatePresence mode="wait">
              {selectedApp ? (
                <motion.div 
                  key={selectedApp._id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass-card sticky top-32 h-fit"
                >
                  <div className="text-center mb-8">
                    <img src={selectedApp.worker_image || "https://via.placeholder.com/150"} className="w-32 h-32 rounded-3xl mx-auto mb-4 object-cover shadow-2xl" />
                    <h2 className="text-2xl font-black">{selectedApp.worker_name}</h2>
                    <p className="text-primary-400 font-bold flex items-center justify-center gap-2 mt-2">
                      <Award size={18} /> Verified Professional
                    </p>
                  </div>

                  <div className="space-y-6 mb-8">
                    <div className="space-y-2">
                      <div className="text-[10px] uppercase font-black text-white/30 tracking-widest">Skills</div>
                      <div className="flex flex-wrap gap-2">
                        {selectedApp.worker_skills?.map(s => (
                          <span key={s.name} className="bg-white/5 border border-white/10 px-3 py-1 rounded-lg text-xs font-bold">{s.name}</span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <a href={`tel:${selectedApp.worker_phone}`} className="flex-1 bg-white/5 hover:bg-white/10 p-3 rounded-2xl text-center transition-colors">
                        <Phone className="mx-auto mb-1 text-primary-400" size={20} />
                        <span className="text-[10px] font-bold uppercase">Call</span>
                      </a>
                      <button className="flex-1 bg-white/5 hover:bg-white/10 p-3 rounded-2xl text-center transition-colors">
                        <MessageSquare className="mx-auto mb-1 text-primary-400" size={20} />
                        <span className="text-[10px] font-bold uppercase">Message</span>
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div className="text-[10px] uppercase font-black text-white/30 tracking-widest">Recent Reviews</div>
                      {workerReviews.length === 0 ? (
                        <p className="text-xs text-white/20 italic">No reviews yet.</p>
                      ) : (
                        <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 scrollbar-hide">
                          {workerReviews.map(r => (
                            <div key={r._id} className="bg-white/5 p-3 rounded-xl border border-white/5">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-[10px] font-bold text-white/60">{r.reviewer_name}</span>
                                <div className="flex gap-0.5 text-accent-amber">
                                  {[...Array(5)].map((_, i) => (
                                    <Award key={i} size={10} className={i < r.rating ? 'fill-current' : 'opacity-20'} />
                                  ))}
                                </div>
                              </div>
                              <p className="text-xs text-white/40 italic">"{r.comment}"</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>


                  <div className="space-y-3 pt-6 border-t border-white/5">
                    <div className="text-[10px] uppercase font-black text-white/30 tracking-widest mb-4 text-center">Manage Application</div>
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => handleStatusUpdate(selectedApp._id, 'accepted')}
                        className="bg-accent-green/10 hover:bg-accent-green/20 text-accent-green py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                      >
                        <CheckCircle2 size={18} /> Accept
                      </button>
                      <button 
                        onClick={() => handleStatusUpdate(selectedApp._id, 'rejected')}
                        className="bg-red-500/10 hover:bg-red-500/20 text-red-400 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                      >
                        <XCircle size={18} /> Reject
                      </button>
                    </div>
                    <button 
                      onClick={() => handleStatusUpdate(selectedApp._id, 'viewed')}
                      className="w-full bg-white/5 hover:bg-white/10 py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-white/60 transition-all"
                    >
                      <Eye size={18} /> Mark as Viewed
                    </button>
                  </div>

                  <form onSubmit={handleSendResponse} className="mt-8 space-y-3">
                    <textarea 
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      placeholder="Send a private note to the worker..."
                      className="glass-input text-sm min-h-[100px] py-3"
                    />
                    <button type="submit" className="btn-gradient w-full py-3 text-sm font-bold">Send Response</button>
                  </form>
                </motion.div>
              ) : (
                <div className="glass-card flex flex-col items-center justify-center text-center py-20 text-white/10">
                  <Users size={40} className="mb-4" />
                  <p className="font-bold">Select an applicant to view details</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
};

export default JobApplications;
