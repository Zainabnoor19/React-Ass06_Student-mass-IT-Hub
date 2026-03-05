import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../config/index';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { Package, MapPin, FileText, Camera, Tag, Loader2, Upload, X } from 'lucide-react';
import { showSuccess, showError, showLoading, closeLoading } from '../components/SweetAlert';

const LostFoundForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    item_name: '',
    campus: '',
    description: '',
    status: 'Lost',
  });

  // Updated campuses array with new options
  const campuses = [
    'Numaish Campus',
    'Aliabad Female Campus',
    'Malir Campus',
    'Paposh Campus',
    'North Karachi Campus',
    'Gulshan Campus'
  ];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Add file size validation
      if (file.size > 2 * 1024 * 1024) {
        showError('Image size should be less than 2MB');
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
    showLoading('Submitting your report...');

    try {
      // 1. User Authentication Check
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !user) {
        closeLoading();
        await showError("Please login first!");
        navigate('/login');
        return;
      }

      let publicImageUrl = '';

      // 2. Image Upload Logic
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${user.id}_${Date.now()}.${fileExt}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('item_images')
          .upload(fileName, imageFile, {
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          console.error("Upload Error Details:", uploadError);
          closeLoading();
          throw new Error("Image upload failed: " + uploadError.message);
        }

        const { data: { publicUrl } } = supabase.storage
          .from('item_images')
          .getPublicUrl(fileName);
        
        publicImageUrl = publicUrl;
      }

      // 3. Insert Data into Table
      const { error: dbError } = await supabase
        .from('items_report')
        .insert([{
          item_name: formData.item_name,
          campus: formData.campus,
          description: formData.description,
          status: formData.status,
          image_url: publicImageUrl,
          user_id: user.id
        }]);

      if (dbError) {
        console.error("Database Error Details:", dbError);
        closeLoading();
        throw dbError;
      }
      
      closeLoading();
      await showSuccess("Item reported successfully!");
      setTimeout(() => navigate('/lost-found-list'), 1500);

    } catch (error) {
      console.error("Submission Error:", error);
      showError(error.message || "An error occurred during submission");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow py-12 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-[#0066b3] p-6 text-center text-white">
            <h2 className="text-2xl font-bold uppercase tracking-widest">Report Item</h2>
            <p className="text-blue-100 text-xs mt-1">Help the community by reporting lost or found items</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6 text-left">
            <div>
              <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                <Package size={14} /> Item Name *
              </label>
              <input 
                required
                type="text"
                placeholder="e.g. Black Wallet"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3]"
                value={formData.item_name}
                onChange={(e) => setFormData({...formData, item_name: e.target.value})}
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                <Tag size={14} /> I have...
              </label>
              <div className="flex gap-4">
                {['Lost', 'Found'].map((s) => (
                  <label key={s} className="flex-1 cursor-pointer">
                    <input 
                      type="radio" 
                      name="status" 
                      className="hidden peer" 
                      checked={formData.status === s}
                      onChange={() => setFormData({...formData, status: s})}
                    />
                    <div className={`text-center p-3 rounded-xl border-2 transition-all ${
                      formData.status === s 
                        ? 'border-[#0066b3] bg-blue-50 text-[#0066b3] font-bold' 
                        : 'border-slate-200 text-slate-500'
                    }`}>
                      {s} an item
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                <MapPin size={14} /> Campus *
              </label>
              <select 
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3]"
                value={formData.campus}
                onChange={(e) => setFormData({...formData, campus: e.target.value})}
              >
                <option value="">Select Campus</option>
                {campuses.map((campus) => (
                  <option key={campus} value={campus}>{campus}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                <Camera size={14} /> Item Photo (Optional)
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
                        Click to upload item image
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase mb-2">
                <FileText size={14} /> Additional Details
              </label>
              <textarea 
                rows="3"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3]"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Describe the item (color, brand, distinguishing features, etc.)"
              ></textarea>
            </div>

            <Button 
              type="submit" 
              className="w-full py-4 uppercase font-black tracking-widest flex justify-center items-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  SUBMITTING...
                </>
              ) : (
                "SUBMIT REPORT"
              )}
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LostFoundForm;