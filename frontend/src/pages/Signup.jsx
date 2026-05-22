import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, Phone, MapPin, Briefcase, ShieldCheck, ChevronDown } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'worker',
    phone: '',
    location: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const { signup, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const validateForm = () => {
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }
    if (!/^\d{10}$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit phone number');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await signup(formData);
      const loggedInUser = await login(formData.email, formData.password);
      if (loggedInUser.role === 'employer') {
        navigate('/employer-dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.1),transparent_70%)] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl glass-card relative z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-400 px-4 py-1 rounded-full mb-4 border border-primary-500/20">
            <ShieldCheck size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Join Workforce AI Today</span>
          </div>

          <h1 className="text-2xl font-black text-gradient mb-2">Create Account</h1>
          <p className="text-white/40">Enter your details to start your journey</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl mb-8 text-center text-sm font-medium"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-white/60 ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input type="text" name="name" onChange={handleChange} className="glass-input pl-12 py-4" placeholder="John Doe" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white/60 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input type="email" name="email" onChange={handleChange} className="glass-input pl-12 py-4" placeholder="john@example.com" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white/60 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input type="password" name="password" onChange={handleChange} className="glass-input pl-12 py-4" placeholder="••••••••" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white/60 ml-1">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input type="tel" name="phone" onChange={handleChange} className="glass-input pl-12 py-4" placeholder="1234567890" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white/60 ml-1">Location</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input type="text" name="location" onChange={handleChange} className="glass-input pl-12 py-4" placeholder="City, State" required />
            </div>
          </div>

          <div className="space-y-2 relative">
            <label className="text-sm font-bold text-white/60 ml-1">Account Type</label>
            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 z-10" size={18} />
              <button
                type="button"
                onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                className="glass-input pl-12 py-4 w-full text-left flex items-center justify-between relative z-0"
              >
                <span>{formData.role === 'worker' ? 'Job Seeker' : 'Job Posting (Employer)'}</span>
                <ChevronDown size={18} className={`text-white/30 transition-transform ${showRoleDropdown ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {showRoleDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 mt-2 w-full glass-card border border-white/10 p-2 z-50 overflow-hidden shadow-2xl"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        handleChange({ target: { name: 'role', value: 'worker' } });
                        setShowRoleDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${formData.role === 'worker' ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-white/5'}`}
                    >
                      Job Seeker
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleChange({ target: { name: 'role', value: 'employer' } });
                        setShowRoleDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${formData.role === 'employer' ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-white/5'}`}
                    >
                      Job Posting (Employer)
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="md:col-span-2 pt-4">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-gradient w-full py-5 text-lg"
            >
              {isSubmitting ? 'Creating Account...' : 'Get Started with Workforce AI'}

            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-white/40">
          Already a member? <Link to="/login" className="text-primary-400 font-bold hover:text-primary-300 transition-colors">Log In here</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;

