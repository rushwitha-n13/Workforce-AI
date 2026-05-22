import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, MapPin, IndianRupee, Clock, Plus, 
  Trash2, AlertCircle, Save, ArrowLeft, Zap,
  Settings, Users, ShieldCheck, List, ChevronDown, CheckCircle2
} from 'lucide-react';
import axios from 'axios';
import TopNav from '../components/TopNav';
import { AuthContext } from '../context/AuthContext';

const PostJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    salary: '',
    requirements: [],
    required_skills: [],
    full_time: true,
    urgent_hiring: false,
    experience_required: ''
  });

  const [newRequirement, setNewRequirement] = useState('');
  const [newSkill, setNewSkill] = useState({ name: '', level: 'Beginner' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showSkillDropdown, setShowSkillDropdown] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [notification, setNotification] = useState(null);

  const GUJARAT_LOCATIONS = [
    'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 
    'Jamnagar', 'Gandhinagar', 'Junagadh', 'Navsari', 'Anand',
    'Morbi', 'Bharuch', 'Bhuj', 'Vapi', 'Ankleshwar'
  ];

  useEffect(() => {
    if (isEdit) {
      const fetchJob = async () => {
        try {
          const res = await axios.get(`http://localhost:8000/jobs/${id}`);
          setFormData(res.data);
        } catch (err) {
          console.error(err);
          alert('Failed to fetch job data');
        }
      };
      fetchJob();
    }
  }, [id, isEdit]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddRequirement = () => {
    if (newRequirement && !formData.requirements.includes(newRequirement)) {
      setFormData(prev => ({
        ...prev,
        requirements: [...prev.requirements, newRequirement]
      }));
      setNewRequirement('');
    }
  };

  const handleAddSkill = () => {
    if (newSkill.name && !formData.required_skills.find(s => s.name === newSkill.name)) {
      setFormData(prev => ({
        ...prev,
        required_skills: [...prev.required_skills, newSkill]
      }));
      setNewSkill({ name: '', level: 'Beginner' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (isEdit) {
        await axios.put(`http://localhost:8000/jobs/${id}`, formData);
      } else {
        await axios.post('http://localhost:8000/jobs/', formData);
      }
      setNotification({ type: 'success', message: isEdit ? 'Job successfully updated!' : 'Job successfully posted!' });
      setTimeout(() => navigate('/employer-dashboard'), 2000);
    } catch (err) {
      console.error(err);
      setNotification({ type: 'error', message: 'Failed to save job. Please try again.' });
      setTimeout(() => setNotification(null), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white md:pt-20 pb-20 relative">
      <TopNav />
      
      {/* Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className={`fixed top-24 left-1/2 z-50 px-8 py-4 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex items-center gap-3 font-black text-lg ${
              notification.type === 'success' ? 'bg-red-500 text-white' : 'bg-dark-800 text-red-400 border border-red-500/30'
            }`}
          >
            {notification.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-4xl mx-auto px-6 pt-12">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate(-1)} className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-black text-gradient">{isEdit ? 'Edit Job Posting' : 'Post a New Job'}</h1>
            <p className="text-white/40">Provide the details to attract the right talent.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-8">
          {/* Basic Info */}
          <div className="glass-card relative z-30">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2 text-primary-400"><Briefcase size={20} /> Basic Information</h3>
            <div className="grid gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase ml-1">Job Title</label>
                <input 
                  type="text" name="title" value={formData.title} onChange={handleInputChange} 
                  className="glass-input" placeholder="e.g. Senior Electrician for Mall" required 
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2 relative">
                  <label className="text-xs font-bold text-white/40 uppercase ml-1">Category</label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                      className="glass-input py-4 w-full text-left flex items-center justify-between"
                    >
                      <span className={formData.category ? 'text-white' : 'text-white/40'}>
                        {formData.category || 'Select Category'}
                      </span>
                      <ChevronDown size={18} className={`text-white/30 transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {showCategoryDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 mt-2 w-full bg-dark-900 border border-white/10 rounded-2xl p-2 z-50 overflow-y-auto max-h-[200px] shadow-2xl"
                        >
                          {['Electrician', 'Plumber', 'Carpenter', 'Mason', 'Farmer', 'Tractor Driver', 'Beautician', 'Driver', 'Mechanic', 'Construction Worker', 'Other'].map(cat => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => {
                                handleInputChange({ target: { name: 'category', value: cat, type: 'text' } });
                                setShowCategoryDropdown(false);
                              }}
                              className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${formData.category === cat ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-white/5'}`}
                            >
                              {cat}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {/* Hidden input for HTML validation if needed */}
                    <input type="hidden" name="category" value={formData.category} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase ml-1">Experience Required</label>
                  <input 
                    type="text" name="experience_required" value={formData.experience_required} onChange={handleInputChange} 
                    className="glass-input" placeholder="e.g. 2-5 Years" 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Location & Pay */}
          <div className="glass-card relative z-20">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2 text-primary-400"><MapPin size={20} /> Location & Payment</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2 relative">
                <label className="text-xs font-bold text-white/40 uppercase ml-1">Location</label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                    className="glass-input py-4 w-full text-left flex items-center justify-between"
                  >
                    <span className={formData.location ? 'text-white' : 'text-white/40'}>
                      {formData.location || 'Select Location'}
                    </span>
                    <ChevronDown size={18} className={`text-white/30 transition-transform ${showLocationDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {showLocationDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 mt-2 w-full bg-dark-900 border border-white/10 rounded-2xl p-2 z-50 overflow-y-auto max-h-[200px] shadow-2xl"
                      >
                        {GUJARAT_LOCATIONS.map(loc => (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => {
                              handleInputChange({ target: { name: 'location', value: loc, type: 'text' } });
                              setShowLocationDropdown(false);
                            }}
                            className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${formData.location === loc ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-white/5'}`}
                          >
                            {loc}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <input type="hidden" name="location" value={formData.location} required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase ml-1">Salary / Daily Wage (₹)</label>
                <div className="relative">
                  <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                  <input 
                    type="text" name="salary" value={formData.salary} onChange={handleInputChange} 
                    className="glass-input pl-10" placeholder="e.g. 800 per day" required 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Skills & Requirements */}
          <div className="glass-card relative z-10">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2 text-primary-400"><ShieldCheck size={20} /> Skills & Requirements</h3>
            <div className="space-y-8">
              {/* Required Skills */}
              <div className="space-y-4">
                <label className="text-xs font-bold text-white/40 uppercase ml-1">Required Skills</label>
                <div className="flex flex-wrap gap-2 mb-4">
                  {formData.required_skills.map(skill => (
                    <span key={skill.name} className="bg-primary-500/20 text-primary-300 border border-primary-500/30 px-3 py-1 rounded-xl text-xs flex items-center gap-2">
                      {skill.name} ({skill.level})
                      <Trash2 size={14} className="cursor-pointer hover:text-red-400" onClick={() => setFormData(p => ({...p, required_skills: p.required_skills.filter(s => s.name !== skill.name)}))} />
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" value={newSkill.name} onChange={(e) => setNewSkill(p => ({...p, name: e.target.value}))}
                    className="glass-input flex-1" placeholder="Skill name..." 
                  />
                  <div className="relative w-40">
                    <button
                      type="button"
                      onClick={() => setShowSkillDropdown(!showSkillDropdown)}
                      className="glass-input w-full flex items-center justify-between"
                    >
                      <span>{newSkill.level}</span>
                      <ChevronDown size={16} className={`text-white/30 transition-transform ${showSkillDropdown ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {showSkillDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 mt-2 w-full bg-dark-900 border border-white/10 rounded-2xl p-2 z-50 shadow-2xl"
                        >
                          {['Beginner', 'Intermediate', 'Expert'].map(level => (
                            <button
                              key={level}
                              type="button"
                              onClick={() => {
                                setNewSkill(p => ({...p, level}));
                                setShowSkillDropdown(false);
                              }}
                              className={`w-full text-left px-3 py-2 rounded-xl transition-colors text-sm ${newSkill.level === level ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-white/5'}`}
                            >
                              {level}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <button type="button" onClick={handleAddSkill} className="btn-gradient px-4 rounded-xl"><Plus size={20} /></button>
                </div>
              </div>

              {/* Requirements List */}
              <div className="space-y-4">
                <label className="text-xs font-bold text-white/40 uppercase ml-1">Other Requirements</label>
                <div className="space-y-2 mb-4">
                  {formData.requirements.map((req, i) => (
                    <div key={i} className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5">
                      <span className="text-sm">{req}</span>
                      <Trash2 size={16} className="text-white/20 hover:text-red-400 cursor-pointer" onClick={() => setFormData(p => ({...p, requirements: p.requirements.filter((_, idx) => idx !== i)}))} />
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" value={newRequirement} onChange={(e) => setNewRequirement(e.target.value)}
                    className="glass-input" placeholder="e.g. Must have own tools" 
                  />
                  <button type="button" onClick={handleAddRequirement} className="btn-gradient px-4 rounded-xl"><Plus size={20} /></button>
                </div>
              </div>
            </div>
          </div>

          {/* Job Options */}
          <div className="glass-card">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2 text-primary-400"><Settings size={20} /> Job Type & Status</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <label className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <Clock size={20} className="text-primary-400" />
                  <span className="font-bold">Full-time Job</span>
                </div>
                <input type="checkbox" name="full_time" checked={formData.full_time} onChange={handleInputChange} className="w-6 h-6 rounded border-white/10 bg-white/5 text-primary-500 focus:ring-primary-500" />
              </label>
              <label className="flex items-center justify-between p-4 bg-red-500/5 rounded-2xl border border-red-500/20 cursor-pointer hover:bg-red-500/10 transition-colors">
                <div className="flex items-center gap-3">
                  <Zap size={20} className="text-red-400" />
                  <span className="font-bold text-red-400">Urgent Hiring</span>
                </div>
                <input type="checkbox" name="urgent_hiring" checked={formData.urgent_hiring} onChange={handleInputChange} className="w-6 h-6 rounded border-red-500/20 bg-white/5 text-red-500 focus:ring-red-500" />
              </label>
            </div>
            <div className="mt-8 space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase ml-1">Detailed Description</label>
              <textarea 
                name="description" value={formData.description} onChange={handleInputChange}
                className="glass-input min-h-[150px] py-4" placeholder="Describe the job duties, working hours, and any specific details..." required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn-gradient w-full py-6 text-xl flex items-center justify-center gap-3 font-black"
          >
            {isSubmitting ? (
              <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <><Save size={24} /> {isEdit ? 'Update Job Posting' : 'Publish Job Posting'}</>
            )}
          </button>
        </form>
      </main>
    </div>
  );
};

export default PostJob;
