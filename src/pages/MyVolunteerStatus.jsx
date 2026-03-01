import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import supabase from '../config/index';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VolunteerIDCard from '../components/VolunteerIDCard';
import { Clock, CheckCircle, XCircle, HandHeart, RefreshCw } from 'lucide-react';

const MyVolunteerStatus = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [applications, setApplications] = useState([]);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    checkUserAndFetch();
  }, []);

  const checkUserAndFetch = async () => {
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !user) {
        navigate('/login');
        return;
      }

      await fetchApplications(user.id);

    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('volunteer_applications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        setApplications(data);
        setHasApplied(true);
      } else {
        setHasApplied(false);
      }
    } catch (error) {
      console.error('Error fetching:', error);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await fetchApplications(user.id);
      }
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'approved':
        return (
          <span className="px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1.5">
            <CheckCircle size={14} />
            Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="px-3 py-1.5 bg-red-100 text-red-700 rounded-full text-xs font-bold flex items-center gap-1.5">
            <XCircle size={14} />
            Rejected
          </span>
        );
      default:
        return (
          <span className="px-3 py-1.5 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold flex items-center gap-1.5">
            <Clock size={14} />
            Pending
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0066b3] mx-auto"></div>
            <p className="mt-4 text-slate-500 font-medium">Loading...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow max-w-4xl mx-auto px-4 py-12 w-full">
        
        {/* Header with Refresh Button */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-800 uppercase tracking-tighter">
              My Volunteer <span className="text-[#0066b3]">Status</span>
            </h1>
            <div className="w-20 h-1.5 bg-[#8dc63f] mt-4 rounded-full"></div>
          </div>
          
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors self-start"
          >
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
            {refreshing ? 'Refreshing...' : 'Refresh Status'}
          </button>
        </div>

        {!hasApplied ? (
          /* No Application */
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <HandHeart size={32} className="text-slate-400" />
            </div>
            
            <h2 className="text-xl font-bold text-slate-800 mb-2">No Application Found</h2>
            <p className="text-slate-500 mb-6">
              You haven't applied for volunteering yet.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/volunteer-form"
                className="px-6 py-3 bg-[#0066b3] text-white rounded-xl font-bold hover:bg-[#005291] transition-colors inline-flex items-center justify-center gap-2"
              >
                <HandHeart size={18} />
                Apply Now
              </Link>
              
              <Link
                to="/home"
                className="px-6 py-3 border border-slate-300 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2"
              >
                Go Home
              </Link>
            </div>
          </div>
        ) : (
          /* Show Applications */
          <div className="space-y-6">
            {applications.map((app, index) => (
              <div 
                key={app.id} 
                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-slate-50 to-white p-6 border-b border-slate-100">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-lg font-bold text-slate-800">Application #{index + 1}</span>
                        {getStatusBadge(app.status)}
                      </div>
                      <p className="text-sm text-slate-500">
                        {new Date(app.created_at).toLocaleDateString('en-PK', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                    
                    {app.status === 'approved' && (
                      <VolunteerIDCard volunteer={app} />
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs text-slate-400 uppercase mb-1">Name</p>
                      <p className="font-medium text-slate-800">{app.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase mb-1">Roll No</p>
                      <p className="font-medium text-slate-800">{app.roll_no}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase mb-1">Event</p>
                      <p className="font-medium text-slate-800">{app.event}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase mb-1">Hours</p>
                      <p className="font-medium text-slate-800">{app.hours}</p>
                    </div>
                  </div>

                  {/* Status Message */}
                  <div className={`mt-6 p-4 rounded-xl ${
                    app.status === 'approved' ? 'bg-green-50' :
                    app.status === 'rejected' ? 'bg-red-50' :
                    'bg-yellow-50'
                  }`}>
                    <div className="flex items-start gap-3">
                      {app.status === 'approved' && <CheckCircle className="text-green-600 mt-0.5" size={18} />}
                      {app.status === 'rejected' && <XCircle className="text-red-600 mt-0.5" size={18} />}
                      {app.status === 'pending' && <Clock className="text-yellow-600 mt-0.5" size={18} />}
                      
                      <div>
                        <p className={`text-sm font-bold ${
                          app.status === 'approved' ? 'text-green-700' :
                          app.status === 'rejected' ? 'text-red-700' :
                          'text-yellow-700'
                        }`}>
                          {app.status === 'approved' && 'Your application has been approved! You can now download your ID card.'}
                          {app.status === 'rejected' && 'Your application has been rejected. Please contact admin for more information.'}
                          {app.status === 'pending' && 'Your application is under review. Please check back later.'}
                        </p>
                      </div>
                    </div>
                  </div>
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

export default MyVolunteerStatus;