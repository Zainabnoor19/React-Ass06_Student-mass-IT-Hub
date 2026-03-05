import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Target, Heart, Shield, Award, Users, Globe } from 'lucide-react';

const About = () => {
  const values = [
    { 
      title: "Our Mission", 
      desc: "To provide quality tech education and welfare services to everyone, regardless of their financial background.",
      icon: Target,
      color: "bg-blue-50 text-[#0066b3]"
    },
    { 
      title: "Our Vision", 
      desc: "To make Pakistan a global tech hub by training 1 million+ students in cutting-edge technologies.",
      icon: Globe,
      color: "bg-green-50 text-[#8dc63f]"
    },
    { 
      title: "Serving Humanity", 
      desc: "Following the path of selflessness to help the needy and provide social justice through technology.",
      icon: Heart,
      color: "bg-blue-50 text-[#0066b3]"
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* HERO SECTION - Matching Home Style */}
        <section className="bg-slate-50 py-20 px-4 text-center border-b border-gray-100">
          <div className="max-w-4xl mx-auto">
            <span className="text-[#8dc63f] font-black tracking-widest text-xs uppercase mb-4 block">About Saylani Welfare</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
              <span className="text-black block">Changing Lives through</span>
              <span className="text-[#0066b3] block mt-1">Education & Welfare</span>
            </h1>
            <p className="text-md md:text-xl text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed">
              Saylani Welfare Trust is not just an organization; it's a movement to uplift the masses through technology, food, and social support.
            </p>
          </div>
        </section>

        {/* CORE VALUES - Cards */}
        <section className="py-20 px-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="p-8 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
                  <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* DETAILED INFO SECTION */}
        <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-8 leading-tight">
                Empowering the Youth for a <br />
                <span className="text-[#8dc63f]">Digital Revolution</span>
              </h2>
              <div className="space-y-6 text-slate-300 leading-relaxed text-sm md:text-base">
                <p>
                  Established in 1999, Saylani Welfare International Trust has been working tirelessly to provide food, medical aid, and most importantly, <strong>IT Education</strong> to the underprivileged.
                </p>
                <p>
                  Under the leadership of <strong>Hazrat Maulana Bashir Farooq Qadri</strong>, we have launched the SMIT (Saylani Mass IT Training) program, which is the backbone of Pakistan's freelance economy today.
                </p>
                <div className="pt-4 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Shield className="text-[#8dc63f]" size={20} />
                    <span className="font-bold text-white uppercase text-xs">Certified Courses</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="text-[#0066b3]" size={20} />
                    <span className="font-bold text-white uppercase text-xs">Global Recognition</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-[#0066b3]/20 rounded-full absolute -top-10 -right-10 w-64 h-64 blur-3xl"></div>
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-[40px] relative z-10">
                <h4 className="text-[#8dc63f] font-black text-5xl mb-2">1999</h4>
                <p className="text-white font-bold uppercase tracking-widest text-xs mb-8">Year of Foundation</p>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-slate-400">Main Campus</span>
                    <span className="font-bold">Bahadurabad, Karachi</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-slate-400">Total Branches</span>
                    <span className="font-bold">600+ Worldwide</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-slate-400">Daily Meals</span>
                    <span className="font-bold">150,000+ People</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="py-24 px-4 text-center">
          <div className="max-w-3xl mx-auto bg-blue-50 p-12 rounded-[50px] border border-blue-100">
            <h2 className="text-3xl font-black text-slate-800 mb-6 uppercase tracking-tighter">Become Part of the Journey</h2>
            <p className="text-slate-600 mb-8 font-medium">Whether you want to learn, volunteer, or contribute, Saylani's doors are always open for those who want to make a difference.</p>
            <button className="bg-[#0066b3] text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              Join Us Today
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;