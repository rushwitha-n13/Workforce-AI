import React, { useContext } from 'react';
import { Briefcase, User, Bell, Search, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const dashboardPath = user?.role === 'employer' ? '/employer-dashboard' : '/worker-dashboard';

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-lg border-t border-white/20 p-4 flex justify-around items-center z-50 md:top-0 md:bottom-auto md:border-b md:border-t-0">
      <Link to="/" className="flex flex-col items-center gap-1 cursor-pointer text-primary-400">
        <Search size={28} />
        <span className="text-xs font-medium">Home</span>
      </Link>
      <Link to={dashboardPath} className="flex flex-col items-center gap-1 cursor-pointer text-white/60 hover:text-white transition-colors">
        <Briefcase size={28} />
        <span className="text-xs font-medium">Dashboard</span>
      </Link>
      <div className="bg-primary-500 p-4 rounded-full -mt-12 shadow-lg shadow-primary-500/50 md:mt-0 cursor-pointer transition-transform hover:scale-110 active:scale-95" onClick={() => navigate('/')}>
        <div className="w-8 h-8 flex items-center justify-center text-white">
          <span className="text-2xl font-black">W</span>
        </div>
      </div>
      <div className="relative flex flex-col items-center gap-1 cursor-pointer text-white/60 hover:text-white transition-colors">
        <Bell size={28} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] font-black flex items-center justify-center">2</span>
        <span className="text-xs font-medium">Alerts</span>
      </div>
      <div onClick={handleLogout} className="flex flex-col items-center gap-1 cursor-pointer text-white/60 hover:text-red-400 transition-colors">
        <LogOut size={28} />
        <span className="text-xs font-medium">Logout</span>
      </div>
    </nav>
  );
};

export default Navbar;
