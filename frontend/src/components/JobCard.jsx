import React, { useContext, useState } from 'react';
import { MapPin, DollarSign, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const JobCard = ({ job }) => {
  const { user } = useContext(AuthContext);
  const [applied, setApplied] = useState(false);

  const handleApply = async () => {
    if (user?.role !== 'worker') {
      alert("Only workers can apply for jobs.");
      return;
    }
    try {
      await axios.post('http://localhost:8000/applications/', { job_id: job._id || job.id });
      setApplied(true);
      alert("Successfully applied!");
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to apply");
    }
  };
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card-premium mb-4 group hover:border-primary-500/50 transition-all cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors">{job.title}</h3>
          <p className="text-white/60 text-sm">{job.employer_name}</p>
        </div>
        {job.trust_score > 4.5 && (
          <div className="flex items-center gap-1 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30">
            <ShieldCheck size={14} />
            <span>Trusted</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 text-white/70 bg-white/5 p-2 rounded-xl">
          <MapPin size={18} className="text-primary-400" />
          <span className="text-sm font-medium truncate">{job.location}</span>
        </div>
        <div className="flex items-center gap-2 text-white/70 bg-white/5 p-2 rounded-xl">
          <DollarSign size={18} className="text-primary-400" />
          <span className="text-sm font-medium truncate">{job.salary}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-white/40 text-xs">
          <Clock size={14} />
          <span>Posted 2 hours ago</span>
        </div>
        {job.match_percentage && (
          <div className="text-primary-400 font-bold text-sm">
            {job.match_percentage}% Match
          </div>
        )}
      </div>
      
      <button 
        onClick={handleApply}
        disabled={applied}
        className={`w-full mt-4 py-3 text-white font-bold rounded-xl transition-all active:scale-[0.98] ${
          applied ? 'bg-gray-500 cursor-not-allowed' : 'bg-primary-600 hover:bg-primary-500'
        }`}
      >
        {applied ? 'Applied' : 'Apply Now'}
      </button>
    </motion.div>
  );
};

export default JobCard;
