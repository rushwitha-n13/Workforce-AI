import React, { useState, useContext } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import TopNav from '../components/TopNav';
import { MapPin, IndianRupee, Globe, Briefcase, CheckCircle2 } from 'lucide-react';

const JobDetails = () => {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [applied, setApplied] = useState(false);
  
  const job = state?.job;

  if (!job) {
    return (
      <div className="min-h-screen bg-dark-950 text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Job Not Found</h2>
          <button onClick={() => navigate('/')} className="btn-gradient px-6 py-2">Go Home</button>
        </div>
      </div>
    );
  }

  const handleApply = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    // Simulate apply for mock jobs
    setApplied(true);
    alert('Successfully applied to the job!');
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white pt-20">
      <TopNav />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="glass-card p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gradient mb-2">{job.title}</h1>
              <p className="text-white/60 flex items-center gap-2 text-lg">
                <Globe size={18} /> {job.company}
              </p>
            </div>
            <span className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border ${
              job.type === 'Full-time' ? 'bg-accent-green/20 text-accent-green border-accent-green/20' :
              job.type === 'Contract' ? 'bg-accent-amber/20 text-accent-amber border-accent-amber/20' :
              'bg-primary-500/20 text-primary-400 border-primary-500/20'
            }`}>
              {job.type}
            </span>
          </div>

          <div className="flex flex-wrap gap-6 mb-8 text-white/80">
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg">
              <MapPin size={18} className="text-primary-400" />
              {job.location}
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg font-bold">
              <IndianRupee size={18} className="text-primary-400" />
              {job.salary}
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg">
              <Briefcase size={18} className="text-primary-400" />
              {job.experience || 'Entry Level'}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">Job Description</h3>
            <p className="text-white/60 leading-relaxed">{job.description}</p>
          </div>

          <div className="flex justify-end pt-6 border-t border-white/10">
            {applied ? (
              <button className="bg-accent-green/20 text-accent-green px-8 py-4 rounded-xl flex items-center gap-2 font-bold cursor-default">
                <CheckCircle2 size={20} /> Applied
              </button>
            ) : (
              <button onClick={handleApply} className="btn-gradient px-8 py-4 rounded-xl text-lg font-bold">
                Apply for this Job
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
