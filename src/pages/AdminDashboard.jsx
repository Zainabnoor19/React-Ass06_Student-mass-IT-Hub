import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../config/index';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Swal from 'sweetalert2';
import { 
  Users, 
  Package, 
  AlertCircle, 
  HandHeart, 
  BarChart3,
  Search,
  Calendar,
  MapPin,
  Check,
  X,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  Edit,
  Trash2,
  Save,
  X as XIcon
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [editingItem, setEditingItem] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [updating, setUpdating] = useState(false);
  
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalItems: 0,
    totalComplaints: 0,
    totalVolunteers: 0,
    pendingComplaints: 0,
    pendingVolunteers: 0
  });

  // Data states
  const [students, setStudents] = useState([]);
  const [items, setItems] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [responses, setResponses] = useState([]);
  const [editForm, setEditForm] = useState({
    item_name: '',
    campus: '',
    description: '',
    status: ''
  });

  // UI states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    checkAdminAccess();
    fetchAllData();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }

      const { data: profile, error } = await supabase
        .from('students')
        .select('role')
        .eq('uid', user.id)
        .single();

      if (error) throw error;

      if (!profile || profile.role !== 'admin') {
        await Swal.fire({
          icon: 'error',
          title: 'Access Denied',
          text: 'Admin only. You will be redirected.',
          timer: 2000,
          showConfirmButton: false
        });
        navigate('/home');
      }
    } catch (error) {
      console.error('Access check error:', error);
      navigate('/login');
    }
  };

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Fetch students
      const { data: studentsData, error: studentsError } = await supabase
        .from('students')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (studentsError) throw studentsError;
      setStudents(studentsData || []);

      // Fetch items
      const { data: itemsData, error: itemsError } = await supabase
        .from('items_report')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (itemsError) throw itemsError;
      setItems(itemsData || []);

      // Fetch complaints
      console.log('Fetching complaints...');
      
      const { data: complaintsData, error: complaintsError } = await supabase
        .from('complaints')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (complaintsError) {
        console.error('Complaints fetch error:', complaintsError);
        throw complaintsError;
      }
      
      console.log('Complaints fetched:', complaintsData);
      setComplaints(complaintsData || []);

      // Fetch volunteers
      const { data: volunteersData, error: volunteersError } = await supabase
        .from('volunteer_applications')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (volunteersError) throw volunteersError;
      setVolunteers(volunteersData || []);

      // Fetch responses
      const { data: responsesData, error: responsesError } = await supabase
        .from('item_responses')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (responsesError) throw responsesError;
      setResponses(responsesData || []);

      // Calculate stats
      const newStats = {
        totalStudents: studentsData?.length || 0,
        totalItems: itemsData?.length || 0,
        totalComplaints: complaintsData?.length || 0,
        totalVolunteers: volunteersData?.filter(v => v.status === 'approved').length || 0,
        pendingComplaints: complaintsData?.filter(c => c.status === 'pending').length || 0,
        pendingVolunteers: volunteersData?.filter(v => v.status === 'pending').length || 0
      };
      
      console.log('Stats calculated:', newStats);
      setStats(newStats);

    } catch (error) {
      console.error('Error fetching data:', error);
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error loading data: ' + error.message,
        timer: 3000,
        showConfirmButton: false
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAllData();
    setRefreshing(false);
    
    await Swal.fire({
      icon: 'success',
      title: 'Refreshed',
      text: 'Dashboard data updated successfully!',
      timer: 1500,
      showConfirmButton: false,
      toast: true,
      position: 'top-end'
    });
  };

  // Lost & Found Item Functions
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
      
      await Swal.fire({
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
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error updating item: ' + error.message
      });
    } finally {
      setUpdating(false);
    }
  };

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
      if (imageUrl) {
        const fileName = imageUrl.split('/').pop();
        await supabase.storage
          .from('item_images')
          .remove([fileName]);
      }

      const { error } = await supabase
        .from('items_report')
        .delete()
        .eq('id', itemId);

      if (error) throw error;

      setItems(prevItems => prevItems.filter(item => item.id !== itemId));
      
      setStats(prev => ({
        ...prev,
        totalItems: prev.totalItems - 1
      }));

      await Swal.fire({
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
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error deleting item: ' + error.message,
        confirmButtonColor: '#0066b3',
        background: '#ffffff'
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleViewImage = (imageUrl) => {
    setSelectedImage(imageUrl);
    setShowImageModal(true);
  };

  // Complaint Functions
  const updateComplaintStatus = async (id, status) => {
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('complaints')
        .update({ status })
        .eq('id', id);

      if (error) throw error;

      setComplaints(complaints.map(c => 
        c.id === id ? { ...c, status } : c
      ));

      setStats(prev => ({
        ...prev,
        pendingComplaints: prev.pendingComplaints - (status !== 'pending' ? 1 : 0)
      }));

      await Swal.fire({
        icon: 'success',
        title: 'Updated!',
        text: `Complaint ${status} successfully!`,
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (error) {
      console.error('Error updating complaint:', error);
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error updating status: ' + error.message,
        confirmButtonColor: '#0066b3'
      });
    } finally {
      setUpdating(false);
    }
  };

  // Volunteer Functions
  const updateVolunteerStatus = async (id, status) => {
    setUpdating(true);
    try {
      const { data, error } = await supabase
        .from('volunteer_applications')
        .update({ status })
        .eq('id', id)
        .select();

      if (error) throw error;

      setVolunteers(volunteers.map(v => 
        v.id === id ? { ...v, status } : v
      ));

      setStats(prev => ({
        ...prev,
        pendingVolunteers: prev.pendingVolunteers - (status !== 'pending' ? 1 : 0),
        totalVolunteers: status === 'approved' ? prev.totalVolunteers + 1 : prev.totalVolunteers
      }));

      await Swal.fire({
        icon: 'success',
        title: 'Updated!',
        text: `Volunteer ${status === 'approved' ? 'approved' : 'rejected'} successfully!`,
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });

    } catch (error) {
      console.error('Error updating volunteer:', error);
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error updating status: ' + error.message,
        confirmButtonColor: '#0066b3'
      });
    } finally {
      setUpdating(false);
    }
  };

  // Response Functions
  const updateResponseStatus = async (id, status) => {
    try {
      const { error } = await supabase
        .from('item_responses')
        .update({ status })
        .eq('id', id);

      if (error) throw error;

      setResponses(responses.map(r => 
        r.id === id ? { ...r, status } : r
      ));

      await Swal.fire({
        icon: 'success',
        title: 'Updated!',
        text: `Response status updated to ${status}`,
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (error) {
      console.error('Error updating response:', error);
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error updating status',
        confirmButtonColor: '#0066b3'
      });
    }
  };

  const saveAdminNotes = async (id, notes) => {
    try {
      const { error } = await supabase
        .from('item_responses')
        .update({ admin_notes: notes })
        .eq('id', id);

      if (error) throw error;

      await Swal.fire({
        icon: 'success',
        title: 'Saved!',
        text: 'Notes saved successfully!',
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (error) {
      console.error('Error saving notes:', error);
    }
  };

  const deleteResponse = async (id) => {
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
    
    try {
      const { error } = await supabase
        .from('item_responses')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setResponses(responses.filter(r => r.id !== id));
      
      await Swal.fire({
        icon: 'success',
        title: 'Deleted!',
        text: 'Response deleted successfully!',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end',
        background: '#ffffff',
        iconColor: '#8dc63f'
      });
    } catch (error) {
      console.error('Error deleting response:', error);
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error deleting response: ' + error.message,
        confirmButtonColor: '#0066b3'
      });
    }
  };

  // Filter functions
  const filteredStudents = students.filter(s => 
    s.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.phone?.includes(searchTerm)
  );

  const filteredItems = items.filter(i => 
    i.item_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.campus?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredComplaints = complaints.filter(c => {
    const matchesSearch = c.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         c.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         c.campus?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredVolunteers = volunteers.filter(v => {
    const matchesSearch = v.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         v.event?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         v.roll_no?.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || v.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredResponses = responses.filter(r => 
    r.responder_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.message?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Stats Cards
  const statsCards = [
    { 
      title: 'Total Students', 
      value: stats.totalStudents, 
      icon: Users, 
      bgColor: 'bg-blue-50',
      iconColor: 'text-[#0066b3]',
      borderColor: 'border-blue-100'
    },
    { 
      title: 'Lost & Found Items', 
      value: stats.totalItems, 
      icon: Package, 
      bgColor: 'bg-green-50',
      iconColor: 'text-[#8dc63f]',
      borderColor: 'border-green-100'
    },
    { 
      title: 'Complaints', 
      value: stats.totalComplaints, 
      icon: AlertCircle, 
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-500',
      borderColor: 'border-orange-100'
    },
    { 
      title: 'Active Volunteers', 
      value: stats.totalVolunteers, 
      icon: HandHeart, 
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-500',
      borderColor: 'border-purple-100'
    }
  ];

  // Image Modal
  const ImageModal = () => {
    if (!showImageModal) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
        <div className="relative max-w-3xl max-h-[90vh]">
          <img 
            src={selectedImage} 
            alt="Full size" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
          <button
            onClick={() => setShowImageModal(false)}
            className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
          >
            <XIcon size={20} />
          </button>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#0066b3] mx-auto"></div>
            <p className="mt-4 text-slate-500 font-bold">Loading Dashboard...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <ImageModal />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-800 uppercase tracking-tighter">
              Admin <span className="text-[#0066b3]">Dashboard</span>
            </h1>
            <div className="w-20 h-1.5 bg-[#8dc63f] mt-4 rounded-full"></div>
          </div>
          
          <Button
            onClick={handleRefresh}
            disabled={refreshing}
            variant="outline"
            className="flex items-center gap-2"
          >
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
            {refreshing ? 'Refreshing...' : 'Refresh Data'}
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index} 
                className={`bg-white rounded-2xl shadow-sm border ${stat.borderColor} p-6 hover:shadow-md transition-all`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                    <Icon className={stat.iconColor} size={24} />
                  </div>
                  <span className="text-2xl font-black text-slate-800">{stat.value}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">{stat.title}</h3>
                <p className="text-xs text-slate-400 mt-2">
                  {stat.title === 'Total Students' && `${students.length} registered`}
                  {stat.title === 'Lost & Found Items' && `${items.filter(i => i.status === 'Lost').length} lost, ${items.filter(i => i.status === 'Found').length} found`}
                  {stat.title === 'Complaints' && `${stats.pendingComplaints} pending`}
                  {stat.title === 'Active Volunteers' && `${stats.pendingVolunteers} pending approval`}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="border-b border-slate-100 overflow-x-auto">
            <div className="flex p-2 gap-1 min-w-max">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'students', label: 'Students', icon: Users },
                { id: 'items', label: 'Lost & Found', icon: Package },
                { id: 'complaints', label: 'Complaints', icon: AlertCircle },
                { id: 'volunteers', label: 'Volunteers', icon: HandHeart },
                { id: 'responses', label: 'Responses', icon: Users }
              ].map(tab => {
                const Icon = tab.icon;
                const showBadge = (tab.id === 'complaints' && stats.pendingComplaints > 0) || 
                                 (tab.id === 'volunteers' && stats.pendingVolunteers > 0);
                const badgeCount = tab.id === 'complaints' ? stats.pendingComplaints : stats.pendingVolunteers;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-[#0066b3] text-white'
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    <Icon size={16} />
                    {tab.label}
                    {showBadge && (
                      <span className="ml-1 px-1.5 py-0.5 bg-red-500 text-white text-[10px] rounded-full">
                        {badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search and Filter Bar */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:border-[#0066b3] focus:ring-1 focus:ring-[#0066b3] outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              {(activeTab === 'complaints' || activeTab === 'volunteers' || activeTab === 'responses') && (
                <select
                  className="px-4 py-2 border border-slate-200 rounded-xl focus:border-[#0066b3] outline-none"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="resolved">Resolved</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
              )}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-xl p-4">
                  <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                    <AlertCircle size={18} className="text-[#0066b3]" />
                    Recent Complaints
                  </h3>
                  <div className="space-y-3">
                    {complaints.slice(0, 5).map(complaint => (
                      <div key={complaint.id} className="bg-white p-3 rounded-lg text-sm border border-slate-100">
                        <div className="flex justify-between items-start">
                          <span className="font-bold text-slate-700">{complaint.category}</span>
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                            complaint.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                            complaint.status === 'resolved' ? 'bg-green-100 text-green-600' :
                            'bg-red-100 text-red-600'
                          }`}>
                            {complaint.status}
                          </span>
                        </div>
                        <p className="text-slate-500 text-xs mt-1 line-clamp-2">{complaint.description}</p>
                        <p className="text-[10px] text-slate-400 mt-2">{complaint.campus} Campus</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4">
                  <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                    <HandHeart size={18} className="text-[#8dc63f]" />
                    Recent Volunteers
                  </h3>
                  <div className="space-y-3">
                    {volunteers.slice(0, 5).map(vol => (
                      <div key={vol.id} className="bg-white p-3 rounded-lg text-sm border border-slate-100">
                        <div className="flex justify-between items-start">
                          <span className="font-bold text-slate-700">{vol.name}</span>
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                            vol.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                            vol.status === 'approved' ? 'bg-green-100 text-green-600' :
                            'bg-red-100 text-red-600'
                          }`}>
                            {vol.status}
                          </span>
                        </div>
                        <p className="text-slate-500 text-xs">{vol.event}</p>
                        <p className="text-[10px] text-slate-400 mt-2">{vol.hours}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Students Tab */}
            {activeTab === 'students' && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="pb-4">Username</th>
                      <th className="pb-4">Email</th>
                      <th className="pb-4">Phone</th>
                      <th className="pb-4">Role</th>
                      <th className="pb-4">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {filteredStudents.map(student => (
                      <tr key={student.uid} className="border-t border-slate-100">
                        <td className="py-3 font-medium text-slate-800">{student.username}</td>
                        <td className="py-3 text-slate-500">{student.email}</td>
                        <td className="py-3 text-slate-500">{student.phone}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                            student.role === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
                          }`}>
                            {student.role}
                          </span>
                        </td>
                        <td className="py-3 text-slate-400 text-xs">
                          {new Date(student.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Lost & Found Items Tab */}
            {activeTab === 'items' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.length === 0 ? (
                  <div className="col-span-full text-center py-8 text-slate-400">
                    No items found
                  </div>
                ) : (
                  filteredItems.map(item => (
                    <div key={item.id} className="bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                      {item.image_url ? (
                        <div className="relative cursor-pointer" onClick={() => handleViewImage(item.image_url)}>
                          <img src={item.image_url} alt={item.item_name} className="w-full h-48 object-cover" />
                        </div>
                      ) : (
                        <div className="w-full h-48 bg-slate-200 flex items-center justify-center">
                          <span className="text-slate-400 text-sm">No Image</span>
                        </div>
                      )}
                      
                      <div className="p-4">
                        {editingItem === item.id ? (
                          // Edit Mode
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
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-bold text-slate-800">{item.item_name}</h3>
                              <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                                item.status === 'Lost' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                              }`}>
                                {item.status}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mb-2 line-clamp-2">{item.description}</p>
                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                              <MapPin size={12} className="text-[#8dc63f]" />
                              {item.campus}
                            </div>
                            <p className="text-[10px] text-slate-400 mb-3">
                              {new Date(item.created_at).toLocaleDateString()}
                            </p>
                            
                            {/* Admin Actions with Theme Colors */}
                            <div className="flex gap-2 border-t pt-3 mt-2">
                              <Button
                                onClick={() => handleEditItem(item)}
                                variant="outline"
                                className="flex-1 py-2 text-xs text-[#8dc63f] border-[#8dc63f] hover:bg-green-50"
                              >
                                <Edit size={12} className="mr-1" /> Edit
                              </Button>
                              <Button
                                onClick={() => handleDeleteItem(item.id, item.image_url)}
                                variant="outline"
                                className="flex-1 py-2 text-xs text-[#0066b3] border-[#0066b3] hover:bg-blue-50"
                              >
                                <Trash2 size={12} className="mr-1" /> Delete
                              </Button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Complaints Tab */}
            {activeTab === 'complaints' && (
              <div className="space-y-4">
                {filteredComplaints.length === 0 ? (
                  <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-100">
                    <AlertCircle className="mx-auto text-slate-400 mb-3" size={40} />
                    <p className="text-slate-500 font-bold">No complaints found</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {complaints.length === 0 ? 'No complaints in database' : 'No complaints match your filters'}
                    </p>
                  </div>
                ) : (
                  filteredComplaints.map(complaint => (
                    <div key={complaint.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100 hover:shadow-md transition-all">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-bold text-slate-800">{complaint.category}</span>
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                              complaint.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                              complaint.status === 'resolved' ? 'bg-green-100 text-green-600' :
                              'bg-red-100 text-red-600'
                            }`}>
                              {complaint.status}
                            </span>
                          </div>
                          
                          <p className="text-sm text-slate-600 mb-2 bg-white p-3 rounded-lg border border-slate-100">
                            {complaint.description}
                          </p>
                          
                          <div className="flex items-center gap-4 text-xs text-slate-400">
                            <span className="flex items-center gap-1">
                              <MapPin size={12} className="text-[#8dc63f]" />
                              {complaint.campus} Campus
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={12} />
                              {new Date(complaint.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        
                        {complaint.status === 'pending' && (
                          <div className="flex gap-2">
                            <Button
                              onClick={() => updateComplaintStatus(complaint.id, 'resolved')}
                              disabled={updating}
                              variant="primary"
                              className="px-4 py-2 text-xs"
                            >
                              <Check size={14} className="mr-1" /> Resolve
                            </Button>
                            <Button
                              onClick={() => updateComplaintStatus(complaint.id, 'rejected')}
                              disabled={updating}
                              variant="outline"
                              className="px-4 py-2 text-xs text-[#0066b3] border-[#0066b3] hover:bg-blue-50"
                            >
                              <X size={14} className="mr-1" /> Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Volunteers Tab */}
            {activeTab === 'volunteers' && (
              <div className="space-y-4">
                {filteredVolunteers.map(vol => (
                  <div key={vol.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-bold text-slate-800">{vol.name}</span>
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                            vol.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                            vol.status === 'approved' ? 'bg-green-100 text-green-600' :
                            'bg-red-100 text-red-600'
                          }`}>
                            {vol.status}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">
                          <span className="font-bold">Roll No:</span> {vol.roll_no} | 
                          <span className="font-bold ml-2">Event:</span> {vol.event} |
                          <span className="font-bold ml-2">Hours:</span> {vol.hours}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-slate-400">
                          <span className="flex items-center gap-1">
                            Applied: {new Date(vol.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        {vol.status === 'pending' && (
                          <>
                            <Button
                              onClick={() => updateVolunteerStatus(vol.id, 'approved')}
                              disabled={updating}
                              variant="primary"
                              className="px-4 py-2 text-xs"
                            >
                              <Check size={14} className="mr-1" /> Approve
                            </Button>
                            <Button
                              onClick={() => updateVolunteerStatus(vol.id, 'rejected')}
                              disabled={updating}
                              variant="outline"
                              className="px-4 py-2 text-xs text-[#0066b3] border-[#0066b3] hover:bg-blue-50"
                            >
                              <X size={14} className="mr-1" /> Reject
                            </Button>
                          </>
                        )}
                        
                        {vol.status === 'approved' && (
                          <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                            <CheckCircle size={16} />
                            <span className="text-xs font-bold">Approved</span>
                          </div>
                        )}
                        
                        {vol.status === 'rejected' && (
                          <div className="flex items-center gap-2 text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                            <XCircle size={16} />
                            <span className="text-xs font-bold">Rejected</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Responses Tab */}
            {activeTab === 'responses' && (
              <div className="space-y-4">
                {filteredResponses.map(response => (
                  <div key={response.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="font-bold text-slate-800">{response.responder_name}</span>
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                            response.status === 'pending' ? 'bg-yellow-100 text-yellow-600' : 
                            response.status === 'contacted' ? 'bg-blue-100 text-blue-600' :
                            response.status === 'resolved' ? 'bg-green-100 text-green-600' :
                            'bg-red-100 text-red-600'
                          }`}>
                            {response.status}
                          </span>
                        </div>
                        
                        <div className="bg-white p-3 rounded-lg mb-3 border border-slate-100">
                          <p className="text-sm text-slate-600 italic">"{response.message}"</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="bg-white p-2 rounded-lg border border-slate-100">
                            <span className="font-bold text-slate-500">Email:</span>
                            <span className="ml-1 text-slate-600">{response.responder_email}</span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-100">
                            <span className="font-bold text-slate-500">Phone:</span>
                            <span className="ml-1 text-slate-600">{response.responder_phone}</span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-100">
                            <span className="font-bold text-slate-500">Date:</span>
                            <span className="ml-1 text-slate-600">
                              {new Date(response.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 min-w-[140px]">
                        <select
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-bold focus:border-[#0066b3] outline-none"
                          value={response.status}
                          onChange={(e) => updateResponseStatus(response.id, e.target.value)}
                        >
                          <option value="pending">Pending</option>
                          <option value="contacted">Contacted</option>
                          <option value="resolved">Resolved</option>
                          <option value="closed">Closed</option>
                        </select>
                        
                        <a
                          href={`mailto:${response.responder_email}?subject=Re: Your response about lost item&body=Dear ${response.responder_name},%0D%0A%0D%0AThank you for your response. We are contacting you regarding your message:%0D%0A%0D%0A"${response.message}"%0D%0A%0D%0ARegards,%0D%0ASaylani Admin Team`}
                          className="w-full px-3 py-2 bg-[#0066b3] text-white rounded-lg text-xs font-bold hover:bg-[#005291] transition-colors text-center"
                        >
                          Send Email
                        </a>
                        
                        {response.responder_phone && (
                          <a
                            href={`https://wa.me/${response.responder_phone.replace(/\D/g, '')}?text=Hello ${response.responder_name}, I'm contacting you from Saylani regarding your response.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full px-3 py-2 bg-[#8dc63f] text-white rounded-lg text-xs font-bold hover:bg-[#7ab332] transition-colors text-center"
                          >
                            WhatsApp
                          </a>
                        )}
                        
                        <Button
                          onClick={() => deleteResponse(response.id)}
                          variant="outline"
                          className="w-full py-2 text-xs text-[#0066b3] border-[#0066b3] hover:bg-blue-50"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-3 border-t border-slate-200">
                      <textarea
                        placeholder="Add admin notes about this response..."
                        className="w-full p-2 text-sm border border-slate-200 rounded-lg focus:border-[#0066b3] outline-none"
                        rows="2"
                        defaultValue={response.admin_notes || ''}
                        onBlur={(e) => saveAdminNotes(response.id, e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AdminDashboard;