import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Search, MessageSquare, Users } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const stats = [
    { value: "200,000+", label: "STUDENTS TRAINED", color: "text-[#0066b3]" },
    { value: "400+", label: "TRAINERS", color: "text-[#8dc63f]" },
    { value: "70%", label: "EMPLOYMENT SUCCESS", color: "text-[#0066b3]" },
    { value: "150+", label: "STARTUPS LAUNCHED", color: "text-[#8dc63f]" }
  ];

  const modules = [
    {
      title: "Lost & Found Module",
      description: "Report lost items or find things reported by others in the Saylani community.",
      primaryBtn: { label: "Report Item", path: "/lost-found-form" },
      secondaryBtn: { label: "View Items", path: "/lost-found-list" },
      borderColor: "border-l-[#0066b3]",
      icon: Search
    },
    {
      title: "Complaints Module",
      description: "Voice your concerns or report any issues directly to the administration.",
      primaryBtn: { label: "File Complaint", path: "/complaint-form" }, // Yeh change kiya
      borderColor: "border-l-[#8dc63f]",
      icon: MessageSquare
    },
    {
    title: "Volunteer Module",
    description: "Join our mission to serve humanity. Register as a volunteer now.",
    primaryBtn: { label: "Register Now", path: "/volunteer-form" },
    borderColor: "border-l-[#0066b3]",
    icon: Users
  }
  ];

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="bg-white py-14 px-4 text-center border-b border-gray-100">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
              <span className="text-black block">Building Pakistan's</span>
              <span className="text-[#0066b3] block mt-1">Tech Future</span>
            </h1>
            <p className="text-sm md:text-lg text-gray-700 font-semibold tracking-wide">
              Changing Lives. Building Careers. Shaping the Future.
            </p>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="py-10 bg-slate-50/50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 transition-transform hover:scale-105">
                  <span className={`text-2xl md:text-4xl font-black ${stat.color}`}>{stat.value}</span>
                  <p className="text-[10px] md:text-xs font-bold text-gray-500 mt-2 uppercase tracking-widest leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MODULES SECTION */}
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter">Student Services</h2>
            <div className="w-20 h-1.5 bg-[#8dc63f] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {modules.map((module, index) => {
              const Icon = module.icon;
              
              const iconBg = module.borderColor.includes("#0066b3") 
                ? "bg-blue-50 text-[#0066b3]" 
                : "bg-green-50 text-[#8dc63f]";

              return (
                <div 
                  key={index} 
                  className={`group bg-white rounded-3xl p-8 shadow-sm border border-slate-100 border-t-[10px] ${module.borderColor.replace('border-l', 'border-t')} transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 flex flex-col items-center text-center`}
                >
                  <div className={`w-16 h-16 ${iconBg} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon size={32} strokeWidth={2.5} />
                  </div>

                  <div className="flex-grow w-full">
                    <h3 className="text-2xl font-bold text-slate-800 mb-4">{module.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-8 px-2">
                      {module.description}
                    </p>
                  </div>
                  
                  <div className="w-full flex gap-3">
                    <Button 
                      variant="primary" 
                      onClick={() => navigate(module.primaryBtn.path)}
                      className="flex-1 py-3 text-[10px] font-black uppercase tracking-wider"
                    >
                      {module.primaryBtn.label}
                    </Button>
                    
                    {module.secondaryBtn && (
                      <Button 
                        variant="outline" 
                        onClick={() => navigate(module.secondaryBtn.path)}
                        className="flex-1 py-3 text-[10px] font-black uppercase tracking-wider"
                      >
                        {module.secondaryBtn.label}
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default Home;