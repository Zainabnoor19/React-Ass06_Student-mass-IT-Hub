import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import supabase from '../config/index';
import saylaniLogo from '../assets/Logo.png';
import { showSuccess, showError, showLoading, closeLoading } from '../components/SweetAlert';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    showLoading('Creating your account...');

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      if (authData.user) {
        const { error: dbError } = await supabase
          .from('students')
          .insert([{
              uid: authData.user.id,
              username: formData.username,
              email: formData.email,
              phone: formData.phone,
              role: 'student'
          }]);

        if (dbError) throw dbError;
        
        closeLoading();
        await showSuccess('Signup successful! Redirecting to login...');
        setTimeout(() => navigate('/login'), 2000);
      }
    } catch (error) {
      closeLoading();
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        
        {/* Logo & Centered Heading */}
        <div className="flex flex-col items-center text-center mb-8">
          <img 
            src={saylaniLogo} 
            alt="Saylani Logo" 
            className="w-44 h-auto mb-4 object-contain"
          />
          <h2 className="text-2xl font-black text-[#0066b3] uppercase tracking-tight">Student Signup</h2>
          <div className="w-12 h-1 bg-[#8dc63f] mt-2 rounded-full"></div>
        </div>

        <form onSubmit={handleSignup} className="space-y-4 text-left">
          <div className="relative z-0 w-full group">
            <input type="text" name="username" value={formData.username} onChange={handleChange} className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Username</label>
          </div>
          <div className="relative z-0 w-full group">
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email Address</label>
          </div>
          <div className="relative z-0 w-full group">
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Phone Number</label>
          </div>
          <div className="relative z-0 w-full group">
            <input type="password" name="password" value={formData.password} onChange={handleChange} className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
          </div>
          <button type="submit" disabled={loading} className="w-full text-white bg-[#0066b3] hover:bg-blue-700 font-bold rounded-xl text-sm px-5 py-4 mt-4 transition-all disabled:opacity-50 shadow-lg shadow-blue-100">
            {loading ? 'Creating Account...' : 'SIGN UP'}
          </button>
        </form>
        <p className="mt-8 text-center text-sm text-slate-600">
          Already have an account? <Link to="/login" className="text-[#0066b3] font-bold hover:underline ml-1">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;