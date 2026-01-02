
import React from 'react';
import { ShieldCheck, Eye, MessageCircle, Heart, Lock } from 'lucide-react';

const ParentsSection: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-bold inline-block uppercase tracking-wider">For Families</div>
        <h1 className="text-4xl md:text-5xl font-kids font-extrabold text-slate-800">Your Child's Safety is Our Priority</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          We believe digital content should be a safe tool to help your child grow in faith and character.
        </p>
      </div>

      {/* Pillars of Safety */}
      <div className="grid md:grid-cols-2 gap-8">
        {[
          { icon: ShieldCheck, title: "Zero Ads", desc: "Your child will never see an advertisement on Little Seeds. We are supported by partners, not ad networks.", color: "text-blue-500", bg: "bg-blue-50" },
          { icon: Eye, title: "Moderated Space", desc: "No public comments are visible to children. Any interaction is pre-moderated to ensure a kind environment.", color: "text-green-500", bg: "bg-green-50" },
          { icon: Lock, title: "Privacy First", desc: "We don't track your child. No personal data is harvested or sold to third parties.", color: "text-purple-500", bg: "bg-purple-50" },
          { icon: Heart, title: "Curated Content", desc: "Every video and activity is reviewed for spiritual accuracy and age-appropriateness.", color: "text-red-500", bg: "bg-red-50" },
        ].map((item, i) => (
          <div key={i} className="flex gap-6 p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className={`${item.bg} ${item.color} p-4 rounded-2xl h-fit`}>
              <item.icon size={28} />
            </div>
            <div>
              <h3 className="text-xl font-kids font-bold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Guide for Parents */}
      <section className="bg-slate-800 text-white rounded-3xl p-10 md:p-16 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-kids font-black mb-6">Guiding Your Little One</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
              <p className="opacity-90">Watch together! Use the videos as conversation starters at the dinner table or before bed.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
              <p className="opacity-90">Try the activities. Helping with a coloring page or a quiz reinforces the lesson of the day.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
              <p className="opacity-90">Pray the memory verse together. Small words can plant big seeds in their hearts.</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 translate-y-1/4">
          <MessageCircle size={300} />
        </div>
      </section>

      {/* Resources Preview */}
      <section className="text-center space-y-8">
        <h3 className="text-2xl font-kids font-bold text-slate-700">Monthly Parent Guide</h3>
        <p className="text-slate-500">Subscribe to get a monthly PDF with discussion points and extra home activities.</p>
        <div className="flex max-w-md mx-auto gap-2">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 bg-white border border-slate-200 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-blue-600 text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors">
            Join
          </button>
        </div>
      </section>
    </div>
  );
};

export default ParentsSection;
