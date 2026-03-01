import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import supabase from '../config/index';
import saylaniLogo from '../assets/Logo.png';
import { showSuccess, showError, showLoading, closeLoading } from '../components/SweetAlert';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    showLoading('Logging you in...');

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      const { data: profile, error: profileError } = await supabase
        .from('students')
        .select('role')
        .eq('uid', data.user.id)
        .single();

      if (profileError) throw profileError;

      closeLoading();
      await showSuccess('Login successful! Welcome back.');

      if (profile.role === 'admin') {
        setTimeout(() => navigate('/dashboard'), 1500);
      } else {
        setTimeout(() => navigate('/home'), 1500);
      }

    } catch (error) {
      closeLoading();
      showError(error.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans text-left">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
        
        {/* Logo & Centered Heading */}
        <div className="flex flex-col items-center text-center mb-10">
          <img 
            src={saylaniLogo} 
            alt="Saylani Logo" 
            className="w-44 h-auto mb-4 object-contain"
          />
          <h2 className="text-2xl font-black text-[#0066b3] uppercase tracking-tight">Student Login</h2>
          <div className="w-12 h-1 bg-[#8dc63f] mt-2 rounded-full"></div>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative z-0 w-full group">
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email Address</label>
          </div>
          <div className="relative z-0 w-full group">
            <input type="password" name="password" value={formData.password} onChange={handleChange} className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
          </div>
          <button type="submit" disabled={loading} className="w-full text-white bg-[#0066b3] hover:bg-blue-700 font-bold rounded-xl text-sm px-5 py-4 mt-2 transition-all shadow-lg shadow-blue-100 text-center">
            {loading ? 'Authenticating...' : 'LOGIN'}
          </button>
        </form>

        <p className="mt-10 text-center text-sm text-slate-600">
          Don't have an account? <Link to="/signup" className="text-[#0066b3] font-bold hover:underline ml-1">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;