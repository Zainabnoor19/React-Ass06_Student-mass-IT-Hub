import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../config/index';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { MapPin, Calendar, Search, Edit, Trash2, Save, X } from 'lucide-react';
import Swal from 'sweetalert2';

const LostFoundList = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [editForm, setEditForm] = useState({
    item_name: '',
    campus: '',
    description: '',
    status: ''
  });

  useEffect(() => {
    getCurrentUser();
    fetchItems();
  }, []);

  const getCurrentUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setCurrentUser(user);
  };

  const fetchItems = async () => {
    try {
      const { data, error } = await supabase
        .from('items_report')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error("Error fetching items:", error.message);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error loading items',
        timer: 2000,
        showConfirmButton: false
      });
    } finally {
      setLoading(false);
    }
  };

  // Edit functions
  const handleEditItem = (item) => {
    setEditingItem(item.id);
    setEditForm({
      item_name: item.item_name || '',
      campus: item.campus || '',
      description: item.description || '',
      status: item.status || 'Lost'
    });
  };

  const handleUpdateItem = async (itemId) => {
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('items_report')
        .update({
          item_name: editForm.item_name,
          campus: editForm.campus,
          description: editForm.description,
          status: editForm.status
        })
        .eq('id', itemId);

      if (error) throw error;

      setItems(items.map(item => 
        item.id === itemId ? { ...item, ...editForm } : item
      ));
      
      setEditingItem(null);
      
      Swal.fire({
        icon: 'success',
        title: 'Updated!',
        text: 'Item updated successfully!',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (error) {
      console.error('Update error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error updating item: ' + error.message
      });
    } finally {
      setUpdating(false);
    }
  };

  // Delete function
  const handleDeleteItem = async (itemId, imageUrl) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#0066b3',
      cancelButtonColor: '#8dc63f',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      background: '#ffffff',
      iconColor: '#0066b3'
    });

    if (!result.isConfirmed) return;
    
    setUpdating(true);
    try {
      // Delete image from storage if exists
      if (imageUrl) {
        const fileName = imageUrl.split('/').pop();
        await supabase.storage
          .from('item_images')
          .remove([fileName]);
      }

      // Delete item from database
      const { error } = await supabase
        .from('items_report')
        .delete()
        .eq('id', itemId);

      if (error) throw error;

      // Update local state
      setItems(prevItems => prevItems.filter(item => item.id !== itemId));
      
      Swal.fire({
        icon: 'success',
        title: 'Deleted!',
        text: 'Item has been deleted.',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end',
        background: '#ffffff',
        iconColor: '#8dc63f'
      });

    } catch (error) {
      console.error('Delete error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error deleting item: ' + error.message
      });
    } finally {
      setUpdating(false);
    }
  };

  // Filter items based on search
  const filteredItems = items.filter(item => 
    item.item_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.campus?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter">
            Lost & <span className="text-[#0066b3]">Found Items</span>
          </h2>
          
          {/* Search Bar */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search items..."
              className="w-full p-3 pl-10 bg-white border border-slate-200 rounded-xl focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3] outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0066b3] mx-auto"></div>
            <p className="mt-4 text-slate-400 font-bold uppercase tracking-widest">Loading Items...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-dashed border-slate-300">
            <p className="text-slate-400 font-bold uppercase">
              {searchTerm ? 'No matching items found.' : 'No items reported yet.'}
            </p>
            {!searchTerm && (
              <button 
                onClick={() => navigate('/lost-found-form')}
                className="mt-4 px-6 py-2 bg-[#0066b3] text-white rounded-xl font-bold hover:bg-[#005291] transition-colors"
              >
                Report an Item
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
                {item.image_url ? (
                  <img 
                    src={item.image_url} 
                    alt={item.item_name} 
                    className="h-48 w-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/400x200?text=No+Image';
                    }}
                  />
                ) : (
                  <div className="h-48 w-full bg-slate-100 flex items-center justify-center">
                    <span className="text-slate-400 font-bold">No Image</span>
                  </div>
                )}
                
                <div className="p-6">
                  {editingItem === item.id ? (
                    // Edit Mode - Only for owner
                    <div className="space-y-3">
                      <input
                        type="text"
                        className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:border-[#0066b3] outline-none"
                        value={editForm.item_name}
                        onChange={(e) => setEditForm({...editForm, item_name: e.target.value})}
                        placeholder="Item name"
                      />
                      <select
                        className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:border-[#0066b3] outline-none"
                        value={editForm.campus}
                        onChange={(e) => setEditForm({...editForm, campus: e.target.value})}
                      >
                        <option value="Bahadurabad">Bahadurabad</option>
                        <option value="Gulshan">Gulshan</option>
                        <option value="North Nazimabad">North Nazimabad</option>
                      </select>
                      <select
                        className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:border-[#0066b3] outline-none"
                        value={editForm.status}
                        onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                      >
                        <option value="Lost">Lost</option>
                        <option value="Found">Found</option>
                      </select>
                      <textarea
                        className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:border-[#0066b3] outline-none"
                        value={editForm.description}
                        onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                        placeholder="Description"
                        rows="2"
                      />
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleUpdateItem(item.id)}
                          disabled={updating}
                          variant="primary"
                          className="flex-1 py-2 text-xs"
                        >
                          <Save size={14} className="mr-1" /> Save
                        </Button>
                        <Button
                          onClick={() => setEditingItem(null)}
                          variant="outline"
                          className="flex-1 py-2 text-xs"
                        >
                          <X size={14} className="mr-1" /> Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <>
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          item.status === 'Lost' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'
                        }`}>
                          {item.status}
                        </span>
                        <div className="flex items-center gap-1 text-slate-400 text-[10px] font-bold">
                          <Calendar size={12} /> 
                          {item.created_at ? new Date(item.created_at).toLocaleDateString() : 'N/A'}
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-slate-800 mb-2 capitalize">{item.item_name}</h3>
                      <div className="flex items-center gap-2 text-slate-500 text-xs mb-4">
                        <MapPin size={14} className="text-[#8dc63f]" /> {item.campus || 'Unknown'} Campus
                      </div>
                      <p className="text-slate-500 text-sm line-clamp-3 mb-4">
                        {item.description || 'No description provided'}
                      </p>
                      
                      {/* Action Buttons - Show Edit/Delete only for owner */}
                      {currentUser && item.user_id === currentUser.id ? (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleEditItem(item)}
                            variant="outline"
                            className="flex-1 py-2 text-xs text-[#8dc63f] border-[#8dc63f] hover:bg-green-50"
                          >
                            <Edit size={14} className="mr-1" /> Edit
                          </Button>
                          <Button
                            onClick={() => handleDeleteItem(item.id, item.image_url)}
                            variant="outline"
                            className="flex-1 py-2 text-xs text-[#0066b3] border-[#0066b3] hover:bg-blue-50"
                          >
                            <Trash2 size={14} className="mr-1" /> Delete
                          </Button>
                        </div>
                      ) : (
                        // For other users - Contact button
                        <button 
                          onClick={() => {
                            Swal.fire({
                              icon: 'info',
                              title: 'Contact Admin',
                              text: 'Please contact admin for more details about this item.',
                              confirmButtonColor: '#0066b3',
                              background: '#ffffff'
                            });
                          }}
                          className="w-full py-2 text-[#0066b3] border border-[#0066b3] rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-blue-50 transition-colors"
                        >
                          Contact Regarding This Item
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default LostFoundList;