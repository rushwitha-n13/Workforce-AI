import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, MapPin, Phone, Mail, Award, Calendar, Briefcase, 
  ChevronRight, Camera, Upload, CheckCircle2, ShieldCheck, 
  Languages, IndianRupee, Info, Plus, Trash2, Save, Wheat
} from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const WorkerProfile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    age: user?.age || '',
    gender: user?.gender || '',
    phone: user?.phone || '',
    email: user?.email || '',
    village: user?.village || '',
    city: user?.city || '',
    district: user?.district || '',
    state: user?.state || '',
    pincode: user?.pincode || '',
    preferred_work_location: user?.preferred_work_location || '',
    skills: user?.skills || [],
    experience_years: user?.experience_years || 0,
    daily_wage: user?.daily_wage || 0,
    languages: user?.languages || [],
    availability_status: user?.availability_status || 'online',
    about_me: user?.about_me || '',
    profile_image: user?.profile_image || '',
    portfolio_images: user?.portfolio_images || [],
    aadhaar_verified: user?.aadhaar_verified || false
  });

  const [newSkill, setNewSkill] = useState({ name: '', level: 'Beginner' });
  const [newLanguage, setNewLanguage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Profile Completion Logic
  const calculateCompletion = () => {
    const fields = [
      'name', 'age', 'gender', 'phone', 'village', 'city', 'district', 
      'state', 'pincode', 'preferred_work_location', 'experience_years', 
      'daily_wage', 'about_me', 'profile_image'
    ];
    let completed = fields.filter(f => formData[f] && formData[f] !== '').length;
    if (formData.skills.length > 0) completed++;
    if (formData.languages.length > 0) completed++;
    if (formData.portfolio_images.length > 0) completed++;
    
    return Math.round((completed / (fields.length + 3)) * 100);
  };

  const completionPercent = calculateCompletion();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddSkill = () => {
    if (newSkill.name && !formData.skills.find(s => s.name === newSkill.name)) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
      setNewSkill({ name: '', level: 'Beginner' });
    }
  };

  const handleRemoveSkill = (skillName) => {
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s.name !== skillName) }));
  };

  const getSkillBadgeColor = (level) => {
    switch (level) {
      case 'Expert': return 'bg-accent-amber/20 text-accent-amber border-accent-amber/30';
      case 'Intermediate': return 'bg-primary-500/20 text-primary-300 border-primary-500/30';
      default: return 'bg-white/5 text-white/60 border-white/10';
    }
  };


  const handleAddLanguage = () => {
    if (newLanguage && !formData.languages.includes(newLanguage)) {
      setFormData(prev => ({ ...prev, languages: [...prev.languages, newLanguage] }));
      setNewLanguage('');
    }
  };

  const handleRemoveLanguage = (lang) => {
    setFormData(prev => ({ ...prev, languages: prev.languages.filter(l => l !== lang) }));
  };

  const handleImageUpload = (e, type) => {
    // Simulated upload - in a real app, this would upload to S3/Cloudinary
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'profile') {
          setFormData(prev => ({ ...prev, profile_image: reader.result }));
        } else {
          setFormData(prev => ({ ...prev, portfolio_images: [...prev.portfolio_images, reader.result] }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await axios.put('http://localhost:8000/auth/profile', formData);
      setUser(res.data);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert('Failed to save profile');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white md:pt-20 pb-20">
      <Navbar />
      
      <main className="max-w-5xl mx-auto px-6 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-2xl font-black text-gradient mb-2">Worker Profile</h1>
            <p className="text-white/40">Complete your profile to gain more trust and better jobs.</p>
          </div>
          
          <div className="glass-card py-4 px-8 flex items-center gap-6">
            <div className="relative w-16 h-16">
              <svg className="w-full h-full -rotate-90">
                <circle cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="4" className="text-white/10" />
                <circle cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="4" 
                  strokeDasharray={175.9} strokeDashoffset={175.9 - (175.9 * completionPercent) / 100} 
                  className="text-primary-500 transition-all duration-1000" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-bold text-sm">
                {completionPercent}%
              </div>
            </div>
            <div>
              <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Completion</div>
              <div className="font-bold text-lg">Profile Status</div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Media & Badges */}
          <div className="space-y-8">
            {/* Profile Image */}
            <div className="glass-card text-center relative overflow-hidden group">
              <div className="relative w-40 h-40 mx-auto mb-6">
                <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-2xl group-hover:bg-primary-500/40 transition-all" />
                <img 
                  src={formData.profile_image || "https://via.placeholder.com/150"} 
                  alt="Profile" 
                  className="w-full h-full rounded-full object-cover border-4 border-white/10 relative z-10" 
                />
                <label className="absolute bottom-0 right-0 z-20 bg-primary-500 p-3 rounded-full cursor-pointer hover:bg-primary-400 transition-colors shadow-lg">
                  <Camera size={20} />
                  <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'profile')} />
                </label>
              </div>
              <h2 className="text-2xl font-bold mb-1">{formData.name || 'Your Name'}</h2>
              <div className="flex justify-center items-center gap-3 mt-4">
                <div className="flex items-center gap-1 bg-accent-amber/20 text-accent-amber px-3 py-1 rounded-full text-xs font-bold border border-accent-amber/20">
                  <Award size={14} /> Trust: {user?.trust_score || '5.0'}
                </div>
                {formData.aadhaar_verified && (
                  <div className="flex items-center gap-1 bg-accent-green/20 text-accent-green px-3 py-1 rounded-full text-xs font-bold border border-accent-green/20">
                    <CheckCircle2 size={14} /> Verified
                  </div>
                )}
              </div>
            </div>

            {/* Aadhaar Verification Placeholder */}
            <div className="glass-card border-primary-500/20 bg-primary-500/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary-500/20 rounded-2xl flex items-center justify-center text-primary-400">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3 className="font-bold">Aadhaar Verification</h3>
                  <p className="text-xs text-white/40">Boost your trust score by 20%</p>
                </div>
              </div>
              {!formData.aadhaar_verified ? (
                <button type="button" className="btn-glass w-full text-sm py-3" onClick={() => setFormData(p => ({...p, aadhaar_verified: true}))}>
                  Verify with Aadhaar
                </button>
              ) : (
                <div className="text-accent-green flex items-center justify-center gap-2 font-bold py-3 bg-accent-green/10 rounded-xl">
                  <CheckCircle2 size={18} /> Fully Verified
                </div>
              )}
            </div>

            {/* Portfolio Section */}
            <div className="glass-card">
              <h3 className="font-bold mb-6 flex items-center gap-2"><Upload size={18} className="text-primary-400" /> Work Portfolio</h3>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {formData.portfolio_images.map((img, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden relative group">
                    <img src={img} className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => setFormData(p => ({...p, portfolio_images: p.portfolio_images.filter((_, idx) => idx !== i)}))}
                      className="absolute inset-0 bg-red-500/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                ))}
                <label className="aspect-square border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary-500/50 hover:bg-white/5 transition-all">
                  <Plus size={24} className="text-white/40" />
                  <span className="text-xs text-white/40 font-bold uppercase">Add Photo</span>
                  <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'portfolio')} />
                </label>
              </div>
              <p className="text-xs text-white/30 text-center">Upload photos of your previous work or certifications.</p>
            </div>
          </div>

          {/* Right Columns: Main Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Personal Details */}
            <div className="glass-card">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2"><User size={20} className="text-primary-400" /> Personal Details</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="glass-input" placeholder="Your full name" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Age</label>
                    <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="glass-input" placeholder="24" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Gender</label>
                    <select name="gender" value={formData.gender} onChange={handleInputChange} className="glass-input appearance-none">
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Phone Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="glass-input" placeholder="10-digit number" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Email Address</label>
                  <input type="email" name="email" value={formData.email} disabled className="glass-input opacity-50 cursor-not-allowed" placeholder="email@example.com" />
                </div>
              </div>
            </div>

            {/* Location Details */}
            <div className="glass-card">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2"><MapPin size={20} className="text-primary-400" /> Location Details</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Village / Area</label>
                  <input type="text" name="village" value={formData.village} onChange={handleInputChange} className="glass-input" placeholder="e.g. Rampur" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">City</label>
                  <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="glass-input" placeholder="e.g. Patna" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">District</label>
                  <input type="text" name="district" value={formData.district} onChange={handleInputChange} className="glass-input" placeholder="District name" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">State</label>
                    <input type="text" name="state" value={formData.state} onChange={handleInputChange} className="glass-input" placeholder="State" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Pincode</label>
                    <input type="text" name="pincode" value={formData.pincode} onChange={handleInputChange} className="glass-input" placeholder="6 digits" />
                  </div>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Preferred Work Location</label>
                  <input type="text" name="preferred_work_location" value={formData.preferred_work_location} onChange={handleInputChange} className="glass-input" placeholder="e.g. Within 20km of City" />
                </div>
              </div>
            </div>

            {/* Professional Details */}
            <div className="glass-card">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2"><Briefcase size={20} className="text-primary-400" /> Professional Details</h3>
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Experience (Years)</label>
                    <input type="number" name="experience_years" value={formData.experience_years} onChange={handleInputChange} className="glass-input" placeholder="e.g. 5" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Expected Daily Wage (₹)</label>
                    <div className="relative">
                      <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                      <input type="number" name="daily_wage" value={formData.daily_wage} onChange={handleInputChange} className="glass-input pl-10" placeholder="e.g. 800" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Skills</label>
                  <div className="flex flex-wrap gap-3 mb-6">
                    <AnimatePresence>
                      {formData.skills.map(skill => (
                        <motion.span 
                          key={skill.name} 
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          className={`${getSkillBadgeColor(skill.level)} border px-4 py-3 rounded-2xl text-sm flex items-center gap-3 shadow-sm`}
                        >
                          <div className="flex flex-col">
                            <span className="font-bold text-white">{skill.name}</span>
                            <span className="text-[10px] uppercase tracking-tighter opacity-60">{skill.level}</span>
                          </div>
                          <Trash2 size={16} className="cursor-pointer hover:text-red-400 transition-colors" onClick={() => handleRemoveSkill(skill.name)} />
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </div>
                  
                  <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex-1">
                      <input 
                        type="text" 
                        value={newSkill.name} 
                        onChange={(e) => setNewSkill(p => ({...p, name: e.target.value}))} 
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                        className="glass-input" 
                        placeholder="Add a skill (e.g. Plumbing, Wiring)" 
                      />
                    </div>
                    <div className="md:w-48">
                      <select 
                        value={newSkill.level} 
                        onChange={(e) => setNewSkill(p => ({...p, level: e.target.value}))}
                        className="glass-input appearance-none"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Expert">Expert</option>
                      </select>
                    </div>
                    <button type="button" onClick={handleAddSkill} className="btn-gradient px-8 py-2 rounded-2xl flex items-center justify-center">
                      <Plus size={24} />
                    </button>
                  </div>
                </div>


                <div className="space-y-4">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Languages Known</label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.languages.map(lang => (
                      <span key={lang} className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm flex items-center gap-2">
                        {lang}
                        <Trash2 size={14} className="cursor-pointer hover:text-red-400" onClick={() => handleRemoveLanguage(lang)} />
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={newLanguage} 
                      onChange={(e) => setNewLanguage(e.target.value)} 
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddLanguage())}
                      className="glass-input" 
                      placeholder="Add a language (e.g. Hindi, English)" 
                    />
                    <button type="button" onClick={handleAddLanguage} className="btn-gradient px-6 py-2 rounded-xl"><Plus size={20} /></button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Availability</label>
                  <div className="flex gap-4">
                    {['online', 'busy', 'offline'].map(status => (
                      <button 
                        key={status}
                        type="button"
                        onClick={() => setFormData(p => ({...p, availability_status: status}))}
                        className={`flex-1 py-3 rounded-xl border font-bold capitalize transition-all ${
                          formData.availability_status === status 
                          ? 'bg-primary-500/20 border-primary-500 text-primary-400' 
                          : 'bg-white/5 border-white/10 text-white/40'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Farming Specialization - Show only if applicable or always for convenience */}
                <div className="pt-8 border-t border-white/5">
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-2 text-emerald-400"><Wheat size={20} /> Farming Specialization</h3>
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Crop Specialization</label>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {formData.crop_specialization?.map(crop => (
                          <span key={crop} className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-2 rounded-xl text-sm flex items-center gap-2">
                            {crop}
                            <Trash2 size={14} className="cursor-pointer hover:text-red-400" onClick={() => setFormData(p => ({...p, crop_specialization: p.crop_specialization.filter(c => c !== crop)}))} />
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          id="new-crop"
                          className="glass-input" 
                          placeholder="e.g. Wheat, Cotton, Mango" 
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              const val = e.target.value;
                              if (val && !formData.crop_specialization.includes(val)) {
                                setFormData(p => ({...p, crop_specialization: [...p.crop_specialization, val]}));
                                e.target.value = '';
                              }
                            }
                          }}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Equipment Skills</label>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {formData.equipment_skills?.map(eq => (
                          <span key={eq} className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-2 rounded-xl text-sm flex items-center gap-2">
                            {eq}
                            <Trash2 size={14} className="cursor-pointer hover:text-red-400" onClick={() => setFormData(p => ({...p, equipment_skills: p.equipment_skills.filter(e => e !== eq)}))} />
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          className="glass-input" 
                          placeholder="e.g. Tractor, Harvester, Drone" 
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              const val = e.target.value;
                              if (val && !formData.equipment_skills.includes(val)) {
                                setFormData(p => ({...p, equipment_skills: [...p.equipment_skills, val]}));
                                e.target.value = '';
                              }
                            }
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Seasonal Availability</label>
                        <select name="seasonal_availability" value={formData.seasonal_availability} onChange={handleInputChange} className="glass-input appearance-none">
                          <option value="">Select Season</option>
                          <option value="kharif">Kharif (June-Oct)</option>
                          <option value="rabi">Rabi (Nov-April)</option>
                          <option value="zaid">Zaid (March-June)</option>
                          <option value="all-year">All Year Round</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">Heavy Machinery License?</label>
                        <div className="flex items-center gap-4 py-4">
                          <button 
                            type="button"
                            onClick={() => setFormData(p => ({...p, heavy_machinery_exp: !p.heavy_machinery_exp}))}
                            className={`w-14 h-8 rounded-full transition-all relative ${formData.heavy_machinery_exp ? 'bg-emerald-500' : 'bg-white/10'}`}
                          >
                            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${formData.heavy_machinery_exp ? 'left-7' : 'left-1'}`} />
                          </button>
                          <span className="font-bold">{formData.heavy_machinery_exp ? 'Yes, I have experience' : 'No experience'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 ml-1 uppercase tracking-wider">About Me</label>
                  <textarea 
                    name="about_me" 
                    value={formData.about_me} 
                    onChange={handleInputChange} 
                    className="glass-input min-h-[150px] resize-none py-4" 
                    placeholder="Tell potential employers about your work experience and why they should hire you..."
                  />
                </div>

              </div>
            </div>

            {/* Save Button */}
            <div className="flex gap-4 items-center sticky bottom-8 z-30">
              <button 
                type="submit" 
                disabled={isSaving}
                className="btn-gradient flex-1 py-5 text-xl relative overflow-hidden group"
              >
                <div className="flex items-center justify-center gap-2 relative z-10">
                  {isSaving ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save size={24} />
                      {saveSuccess ? 'Profile Saved!' : 'Save & Update Profile'}
                    </>
                  )}
                </div>
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default WorkerProfile;
