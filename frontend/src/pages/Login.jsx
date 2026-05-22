import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      const loggedInUser = await login(email, password);
      if (loggedInUser.role === 'employer') {
        navigate('/employer-dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500/10 blur-[100px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass-card relative z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-400 px-4 py-1 rounded-full mb-4 border border-primary-500/20">
            <ShieldCheck size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Secure Login</span>
          </div>
          <h1 className="text-2xl font-black text-gradient mb-2">Workforce AI</h1>

          <p className="text-white/40">Welcome back! Please enter your details.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl mb-8 text-center text-sm"
          >
            {error}
          </motion.div>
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

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-bold text-white/60">Password</label>
              <Link to="/forgot-password" size="sm" className="text-primary-400 text-xs font-bold hover:text-primary-300">
                Forgot password?
              </Link>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary-400 transition-colors" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass-input pl-12"
                placeholder="••••••••"
                required 
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="btn-gradient w-full py-4 text-lg mt-4 group"
          >
            {isSubmitting ? 'Logging in...' : (
              <span className="flex items-center justify-center gap-2">
                Log In <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </button>
        </form>

        <p className="mt-10 text-center text-white/40">
          Don't have an account? <Link to="/signup" className="text-primary-400 font-bold hover:text-primary-300 transition-colors">Sign up for free</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;

