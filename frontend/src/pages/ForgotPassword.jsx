import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Send, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');
    setError('');
    try {
      const res = await axios.post(`http://localhost:8000/auth/forgot-password?email=${email}`);
      setMessage(res.data.message);
    } catch (err) {
      setError('Failed to process request. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(139,92,246,0.1),transparent_70%)] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card relative z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-400 px-4 py-1 rounded-full mb-4 border border-primary-500/20">
            <ShieldCheck size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Account Recovery</span>
          </div>
          <h1 className="text-3xl font-black text-gradient mb-2">Forgot Password?</h1>
          <p className="text-white/40">Enter your email and we'll send you a link to reset your password.</p>
        </div>

        {message && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-accent-green/10 border border-accent-green/20 text-accent-green p-4 rounded-2xl mb-8 text-center text-sm font-medium"
          >
            {message}
          </motion.div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl mb-8 text-center text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-white/60 ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary-400 transition-colors" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input pl-12"
                placeholder="name@company.com"
                required 
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting || message}
            className="btn-gradient w-full py-4 text-lg group"
          >
            {isSubmitting ? 'Sending...' : (
              <span className="flex items-center justify-center gap-2">
                Send Reset Link <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            )}
          </button>
        </form>

        <div className="mt-10 text-center">
          <Link to="/login" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm font-bold">
            <ArrowLeft size={16} /> Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
