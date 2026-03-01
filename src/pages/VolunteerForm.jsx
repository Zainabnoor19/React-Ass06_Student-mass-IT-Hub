import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../config/index';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { Users, Calendar, Clock, Image, Hash, Loader2, Upload, X } from 'lucide-react';
import { showSuccess, showError, showLoading, closeLoading } from '../components/SweetAlert';

const VolunteerForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    roll_no: '',
    event: '',
    hours: ''
  });

  const events = [
    'Food Distribution',
    'Medical Camp',
    'Education Support',
    'Cleanliness Drive',
    'Blood Donation Camp',
    'Winter Relief',
    'Flood Relief',
    'Ramadan Package Distribution',
    'Qurbani Meat Distribution',
    'Tech Workshop Assistant'
  ];

  const hoursOptions = [
    '1 hour',
    '2 hours',
    '3 hours',
    '4 hours',
    '5 hours',
    '6 hours',
    'Full Day (8 hours)',
    'Weekend (16 hours)',
    'Flexible'
  ];

  // Handle image selection and preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        showError('Image size should be less than 2MB');
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        showError('Please upload an image file');
        return;
      }
      
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    showLoading('Submitting your application...');

    try {
      // Get current user
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !user) {
        closeLoading();
        await showError("Please login first!");
        navigate('/login');
        return;
      }

      let publicImageUrl = '';

      // Upload image if selected
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${user.id}_${Date.now()}.${fileExt}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('volunteer_images')
          .upload(fileName, imageFile, {
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          console.error("Upload Error:", uploadError);
          closeLoading();
          throw new Error("Image upload failed: " + uploadError.message);
        }

        const { data: { publicUrl } } = supabase.storage
          .from('volunteer_images')
          .getPublicUrl(fileName);
        
        publicImageUrl = publicUrl;
      }

      // Insert volunteer application
      const { error: dbError } = await supabase
        .from('volunteer_applications')
        .insert([{
          user_id: user.id,
          name: formData.name,
          roll_no: formData.roll_no,
          event: formData.event,
          hours: formData.hours,
          image_url: publicImageUrl,
          status: 'pending'
        }]);

      if (dbError) throw dbError;

      closeLoading();
      await showSuccess('Application submitted successfully! Admin will review it soon.');
      
      // Reset form
      setFormData({
        name: '',
        roll_no: '',
        event: '',
        hours: ''
      });
      setImageFile(null);
      setImagePreview(null);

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
              Volunteer <span className="text-[#0066b3]">Application</span>
            </h1>
            <div className="w-20 h-1.5 bg-[#8dc63f] mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-500 mt-4 text-sm">
              Join our mission to serve humanity. Register as a volunteer now.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-r from-[#0066b3] to-[#005291] p-6 text-center text-white">
              <Users className="mx-auto mb-2" size={32} />
              <h2 className="text-2xl font-bold uppercase tracking-widest">Volunteer Registration</h2>
              <p className="text-blue-100 text-xs mt-1">All fields are required</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 text-left">
              
              {/* Full Name */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                  <Users size={14} /> Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3] transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              {/* Roll Number */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                  <Hash size={14} /> Roll Number *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. 2024-1234"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3] transition-all"
                  value={formData.roll_no}
                  onChange={(e) => setFormData({...formData, roll_no: e.target.value})}
                />
              </div>

              {/* Event Dropdown */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                  <Calendar size={14} /> Select Event *
                </label>
                <select
                  required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3] transition-all"
                  value={formData.event}
                  onChange={(e) => setFormData({...formData, event: e.target.value})}
                >
                  <option value="">Choose an event</option>
                  {events.map((event) => (
                    <option key={event} value={event}>{event}</option>
                  ))}
                </select>
              </div>

              {/* Hours Dropdown */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                  <Clock size={14} /> Available Hours *
                </label>
                <select
                  required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3] transition-all"
                  value={formData.hours}
                  onChange={(e) => setFormData({...formData, hours: e.target.value})}
                >
                  <option value="">Select hours</option>
                  {hoursOptions.map((hours) => (
                    <option key={hours} value={hours}>{hours}</option>
                  ))}
                </select>
              </div>

              {/* Picture Upload */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                  <Image size={14} /> Profile Picture (Optional)
                </label>
                <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-4 hover:border-[#0066b3] transition-colors bg-slate-50">
                  {imagePreview ? (
                    <div className="relative">
                      <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => {
                          setImageFile(null);
                          setImagePreview(null);
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <input 
                        type="file" 
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleImageChange}
                      />
                      <div className="text-center py-4">
                        <Upload className="mx-auto text-slate-400 mb-2" size={24} />
                        <span className="text-xs text-slate-500">
                          Click to upload photo (max 2MB)
                        </span>
                      </div>
                    </>
                  )}
                </div>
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
                  "SUBMIT APPLICATION"
                )}
              </Button>

              {/* Note */}
              <p className="text-[10px] text-slate-400 text-center mt-4">
                Your application will be reviewed by the admin. You will receive an ID card upon approval.
              </p>
            </form>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default VolunteerForm;