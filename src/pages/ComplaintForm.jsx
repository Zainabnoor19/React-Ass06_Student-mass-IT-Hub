import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../config/index';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { AlertCircle, MapPin, FileText, Loader2 } from 'lucide-react';
import { showSuccess, showError, showLoading, closeLoading } from '../components/SweetAlert';

const ComplaintForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    campus: ''
  });

  const categories = [
    'Infrastructure Issue',
    'Faculty Related',
    'Administrative',
    'Harassment',
    'Cleanliness',
    'Security',
    'Transport',
    'Other'
  ];

  // Updated campuses array with new options
  const campuses = [
    'Numaish Campus',
    'Aliabad Female Campus',
    'Malir Campus',
    'Paposh Campus',
    'North Karachi Campus',
    'Gulshan Campus'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    showLoading('Submitting your complaint...');

    try {
      // Get current user
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !user) {
        closeLoading();
        await showError("Please login first!");
        navigate('/login');
        return;
      }

      console.log('Submitting complaint for user:', user.id); // Debug log

      // Insert complaint with .select() to confirm insertion
      const { data, error: dbError } = await supabase
        .from('complaints')
        .insert([{
          user_id: user.id,
          category: formData.category,
          description: formData.description,
          campus: formData.campus,
          status: 'pending'
        }])
        .select();

      if (dbError) {
        console.error('Insert error:', dbError);
        throw dbError;
      }

      console.log('Inserted complaint:', data); // Debug log

      closeLoading();
      await showSuccess('Complaint submitted successfully! Admin will review it soon.');
      
      // Reset form
      setFormData({
        category: '',
        description: '',
        campus: ''
      });

    } catch (error) {
      console.error("Submission Error:", error);
      closeLoading();
      showError(error.message || "An error occurred during submission");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow py-12 px-4">
        <div className="max-w-2xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-black text-slate-800 uppercase tracking-tighter">
              File a <span className="text-[#0066b3]">Complaint</span>
            </h1>
            <div className="w-20 h-1.5 bg-[#8dc63f] mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-500 mt-4 text-sm">
              Your voice matters. Help us improve by reporting your concerns.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-r from-[#0066b3] to-[#005291] p-6 text-center text-white">
              <AlertCircle className="mx-auto mb-2" size={32} />
              <h2 className="text-2xl font-bold uppercase tracking-widest">Complaint Form</h2>
              <p className="text-blue-100 text-xs mt-1">All fields are required</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 text-left">
              
              {/* Category Dropdown */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                  <AlertCircle size={14} /> Complaint Category *
                </label>
                <select
                  required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3] transition-all"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Campus Dropdown - Updated */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                  <MapPin size={14} /> Campus *
                </label>
                <select
                  required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3] transition-all"
                  value={formData.campus}
                  onChange={(e) => setFormData({...formData, campus: e.target.value})}
                >
                  <option value="">Select Campus</option>
                  {campuses.map((campus) => (
                    <option key={campus} value={campus}>{campus}</option>
                  ))}
                </select>
              </div>

              {/* Description Textarea */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                  <FileText size={14} /> Detailed Description *
                </label>
                <textarea
                  required
                  rows="5"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3] transition-all resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Please describe your complaint in detail... (What happened, when, where, who was involved, etc.)"
                ></textarea>
                <p className="text-right text-[10px] text-slate-400 mt-1">
                  {formData.description.length} characters
                </p>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full py-4 uppercase font-black tracking-widest flex justify-center items-center gap-2 text-base"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    SUBMITTING...
                  </>
                ) : (
                  "SUBMIT COMPLAINT"
                )}
              </Button>

              {/* Note */}
              <p className="text-[10px] text-slate-400 text-center mt-4">
                Your complaint will be kept confidential and reviewed by the administration.
              </p>
            </form>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ComplaintForm;