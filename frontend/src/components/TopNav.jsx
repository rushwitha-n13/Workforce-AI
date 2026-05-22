import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, LogOut, Settings, Home as HomeIcon, Search as SearchIcon } from 'lucide-react';

const TopNav = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Get user-friendly role display
  const getRoleDisplay = (role) => {
    switch(role?.toLowerCase()) {
      case 'worker':
        return 'Job Seeker';
      case 'employer':
        return 'Employer';
      case 'admin':
        return 'Admin';
      default:
        return 'User';
    }
  };

  // Calculate profile completion percentage
  const getProfileCompletion = () => {
    if (!user) return 0;
    const fields = ['name', 'age', 'gender', 'phone', 'village', 'city', 'district', 'state', 'pincode', 'about_me'];
    let completed = fields.filter(f => user[f] && user[f] !== '').length;
    return Math.round((completed / fields.length) * 100);
  };

  const profileCompletion = getProfileCompletion();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-dark-950/95 backdrop-blur-xl border-b border-white/10 p-4 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/10"
          >
            <div className="w-10 h-10 rounded-full bg-primary-500/30 flex items-center justify-center text-primary-400 font-bold">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-sm font-bold">{user?.name || 'User'}</div>
              <div className="text-xs text-white/40 capitalize">{getRoleDisplay(user?.role)}</div>
            </div>
          </button>

          {/* Dropdown Menu */}
          {profileOpen && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-dark-900 border border-white/10 rounded-2xl shadow-xl overflow-hidden z-50">
              {/* Profile Info */}
              <div className="p-6 border-b border-white/10 bg-dark-800">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary-500/30 flex items-center justify-center text-primary-400 text-2xl font-bold">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{user?.name}</h3>
                    <p className="text-sm text-white/40">{getRoleDisplay(user?.role)}</p>
                  </div>
                </div>
                
                {/* Profile Completion */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-primary-400">Profile Completion</span>
                    <span className="text-xs font-bold">{profileCompletion}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-500 transition-all" style={{ width: `${profileCompletion}%` }} />
                  </div>
                </div>

                {/* Trust Score */}
                <div className="text-xs text-white/60">
                  Trust Score: <span className="font-bold text-primary-400">{user?.trust_score || 0}/5.0</span>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-2">
                <Link
                  to={user?.role === 'employer' ? '/employer-dashboard' : '/worker-profile'}
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-white/80 hover:text-white"
                >
                  <User size={18} />
                  <span>View Profile</span>
                </Link>
                <Link
                  to={user?.role === 'employer' ? '/employer-dashboard' : '/worker-profile'}
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-white/80 hover:text-white"
                >
                  <Settings size={18} />
                  <span>Settings</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 transition-colors text-red-400 hover:text-red-300"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Center: Logo */}
        <Link to="/" className="flex items-center gap-2 cursor-pointer absolute left-1/2 transform -translate-x-1/2">
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center font-black text-white shadow-lg shadow-primary-500/50">
            W
          </div>
          <span className="font-bold text-gradient hidden sm:inline">Workforce AI</span>
        </Link>

        {/* Right: Navigation Links */}
        <div className="flex items-center gap-2 sm:gap-4">
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
