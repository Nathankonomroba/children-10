
import React from 'react';
import { Target, TrendingUp, Handshake, Globe } from 'lucide-react';

const PartnersSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-24">
      {/* Vision */}
      <section className="flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-kids font-extrabold text-slate-800 leading-tight">
            Building the Future <br />
            <span className="text-purple-600 text-3xl md:text-4xl">One Digital Seed at a Time</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Little Seeds is a mission-driven platform dedicated to providing quality spiritual education globally. We believe every child deserves access to safe, uplifting content regardless of their location or background.
          </p>
          <div className="flex gap-4">
            <button className="bg-purple-600 text-white font-bold px-8 py-4 rounded-2xl hover:bg-purple-700 shadow-lg shadow-purple-100 transition-all">
              Become a Partner
            </button>
            <button className="bg-white border-2 border-slate-200 text-slate-700 font-bold px-8 py-4 rounded-2xl hover:bg-slate-50">
              See Impact
            </button>
          </div>
        </div>
        <div className="md:w-1/2 bg-purple-50 rounded-[40px] p-8 grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-2">
            <div className="text-purple-600 font-black text-3xl">10k+</div>
            <div className="text-slate-500 text-sm font-bold">Kids Reached</div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-2 translate-y-8">
            <div className="text-purple-600 font-black text-3xl">15</div>
            <div className="text-slate-500 text-sm font-bold">Partner Ministries</div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-2">
            <div className="text-purple-600 font-black text-3xl">50+</div>
            <div className="text-slate-500 text-sm font-bold">Videos Produced</div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-2 translate-y-8">
            <div className="text-purple-600 font-black text-3xl">Free</div>
            <div className="text-slate-500 text-sm font-bold">Always & Forever</div>
          </div>
        </div>
      </section>

      {/* Collaboration Types */}
      <section className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-kids font-extrabold text-slate-800">How to Collaborate</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Globe, title: "Regional Expansion", desc: "Help us translate and localize content for different cultures and languages." },
            { icon: TrendingUp, title: "Content Creation", desc: "For creators and artists: bring your talents to a platform that values truth." },
            { icon: Handshake, title: "Ministry Integration", desc: "For churches: use our platform to supplement your physical children's ministry." },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-shadow text-center">
              <div className="mx-auto w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-kids font-bold text-slate-800 mb-3">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Donation Banner */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-12 text-white text-center">
        <h2 className="text-3xl font-kids font-black mb-4">Support the Vision</h2>
        <p className="max-w-2xl mx-auto mb-10 text-purple-100">
          Your donations go directly toward producing new videos, creating interactive activities, and keeping the platform ad-free for every child.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {['$10', '$25', '$50', 'Custom'].map(amount => (
            <button key={amount} className="bg-white/10 hover:bg-white/20 border border-white/20 px-8 py-4 rounded-xl font-bold transition-colors">
              {amount}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PartnersSection;
