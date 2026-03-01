import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, ChevronDown, LogOut, Menu, X } from 'lucide-react';
import supabase from '../config/index';
import saylaniLogo from '../assets/Logo.png';

const Navbar = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [userName, setUserName] = useState("Student");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('students')
          .select('username, role')
          .eq('uid', user.id)
          .single();
        if (data) {
          setUserName(data.username);
          setIsAdmin(data.role === 'admin');
        }
      }
    };
    getUser();
  }, []);

  return (
    <nav className="bg-white shadow-sm border-b-4 border-[#8dc63f] sticky top-0 z-50 w-full font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Logo */}
          <Link to="/home" className="flex items-center">
            <img src={saylaniLogo} alt="Saylani Logo" className="h-10 md:h-14 w-auto object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/home" className="text-sm font-bold text-slate-600 hover:text-[#0066b3] transition-colors uppercase tracking-wide">
              Home
            </Link>
            <Link to="/about" className="text-sm font-bold text-slate-600 hover:text-[#0066b3] transition-colors uppercase tracking-wide">
              About
            </Link>
            
            {/* Modules Dropdown - Clean Version */}
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1 text-sm font-bold text-slate-600 hover:text-[#0066b3] transition-colors uppercase tracking-wide focus:outline-none"
              >
                Modules <ChevronDown size={14} />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-100 shadow-xl rounded-xl py-2 overflow-hidden">
                  {/* Lost & Found Module */}
                  <Link 
                    to="/lost-found-list" 
                    className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-[#0066b3] transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Lost & Found
                  </Link>
                  
                  {/* Complaints Module */}
                  <Link 
                    to="/complaint-form" 
                    className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-[#0066b3] transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Complaints
                  </Link>
                  
                  {/* Volunteer Module */}
                  <Link 
                    to="/volunteer-form" 
                    className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-[#0066b3] transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Volunteer
                  </Link>
                  
                  {/* Divider */}
                  <div className="border-t border-slate-100 my-1"></div>
                  
                  {/* My Volunteer Status */}
                  <Link 
                    to="/my-volunteer-status" 
                    className="block px-4 py-2.5 text-sm font-medium text-[#0066b3] bg-blue-50/50 hover:bg-blue-100 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    My Volunteer Status
                  </Link>
                  
                  {/* Admin Dashboard - Only for Admin */}
                  {isAdmin && (
                    <>
                      <div className="border-t border-slate-100 my-1"></div>
                      <Link 
                        to="/dashboard" 
                        className="block px-4 py-2.5 text-sm font-bold text-purple-600 bg-purple-50 hover:bg-purple-100 transition-colors"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Admin Dashboard
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* User Info & Mobile Menu */}
          <div className="flex items-center gap-3 sm:gap-5">
            
            {/* Desktop User Info */}
            <div className="hidden sm:flex items-center gap-3 border-l pl-4 border-slate-200">
              <div className="text-right">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Welcome</p>
                <p className="text-sm font-black text-[#0066b3] truncate max-w-[120px]">{userName}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-[#0066b3] to-[#005291] rounded-full flex items-center justify-center text-white shadow-md">
                <User size={18} />
              </div>
              <button 
                onClick={() => navigate('/logout')} 
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 py-4 px-4 shadow-lg">
          <div className="space-y-1">
            {/* Mobile User Info */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#0066b3] to-[#005291] rounded-full flex items-center justify-center text-white shadow-md">
                <User size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Welcome</p>
                <p className="text-base font-black text-[#0066b3]">{userName}</p>
              </div>
            </div>

            {/* Mobile Navigation Links */}
            <Link 
              to="/home" 
              className="block px-3 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="block px-3 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            
            <div className="border-t border-slate-100 my-2"></div>
            
            {/* Mobile Modules */}
            <div className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Modules</div>
            <Link 
              to="/lost-found-list" 
              className="block px-3 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-[#0066b3] rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Lost & Found
            </Link>
            <Link 
              to="/complaint-form" 
              className="block px-3 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-[#0066b3] rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Complaints
            </Link>
            <Link 
              to="/volunteer-form" 
              className="block px-3 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-[#0066b3] rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Volunteer
            </Link>
            
            <div className="border-t border-slate-100 my-2"></div>
            
            {/* Mobile My Account */}
            <div className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">My Account</div>
            <Link 
              to="/my-volunteer-status" 
              className="block px-3 py-3 text-sm font-medium text-[#0066b3] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              My Volunteer Status
            </Link>
            
            {/* Mobile Admin Dashboard */}
            {isAdmin && (
              <Link 
                to="/dashboard" 
                className="block px-3 py-3 mt-2 text-sm font-bold text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Admin Dashboard
              </Link>
            )}
            
            {/* Mobile Logout */}
            <button 
              onClick={() => { 
                navigate('/logout'); 
                setIsMobileMenuOpen(false); 
              }}
              className="w-full mt-4 px-3 py-3 text-sm font-bold text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;