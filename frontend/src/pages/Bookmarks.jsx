import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Search, Briefcase, MapPin, IndianRupee, Clock, ArrowRight } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const Bookmarks = () => {
  const [bookmarkedJobs, setBookmarkedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        // Simplified: Fetch all jobs and filter locally for this demo
        // In production, we'd have a specific /user/bookmarks-jobs endpoint
        const [jobsRes, userRes] = await Promise.all([
          axios.get('http://localhost:8000/jobs/'),
          axios.get('http://localhost:8000/auth/me')
        ]);
        
        const bookmarks = userRes.data.bookmarks || [];
        setBookmarkedJobs(jobsRes.data.filter(j => bookmarks.includes(j._id || j.id)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookmarks();
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 text-white md:pt-20 pb-20">
      <Navbar />
      
      <main className="max-w-5xl mx-auto px-6 pt-12">
        <div className="mb-12">
          <h1 className="text-3xl font-black text-gradient mb-2">Saved Jobs</h1>
          <p className="text-white/40 text-lg">Your curated list of interesting opportunities.</p>
        </div>

        {loading ? (
          <div className="grid gap-6">
            {[1, 2, 3].map(i => <div key={i} className="h-40 glass-card animate-pulse" />)}
          </div>
        ) : bookmarkedJobs.length === 0 ? (
          <div className="glass-card py-20 text-center">
            <Heart size={60} className="mx-auto mb-4 text-white/5" />
            <h3 className="text-2xl font-bold mb-2 text-white/60">No bookmarks yet</h3>
            <p className="text-white/20 mb-8">Save interesting jobs to view them later.</p>
            <Link to="/" className="btn-gradient px-8 py-3 rounded-xl font-bold inline-block">Browse Jobs</Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookmarkedJobs.map((job, i) => (
              <motion.div 
                key={job._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card hover:border-primary-500/30 transition-all group"
              >
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex gap-6 items-center flex-1">
                    <div className="w-14 h-14 bg-primary-500/10 rounded-2xl flex items-center justify-center text-primary-400">
                      <Briefcase size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary-400 transition-colors">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-white/40 text-sm font-medium">
                        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                        <span className="flex items-center gap-1"><IndianRupee size={14} /> {job.salary}</span>
                        <span className="flex items-center gap-1"><Clock size={14} /> {job.full_time ? 'Full-time' : 'Part-time'}</span>
                      </div>
                    </div>
                  </div>
                  <button className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors text-primary-400">
                    <Heart size={24} className="fill-current" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Bookmarks;
