
import React from 'react';
import { View } from '../types';

interface HomeProps {
  setView: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ setView }) => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block bg-orange-100 text-orange-600 px-6 py-2 rounded-full font-bold mb-6 animate-bounce">
            Welcome to Our Garden! 👋
          </div>
          <h1 className="text-5xl md:text-7xl font-kids font-extrabold text-slate-800 leading-tight mb-8">
            Helping Little Hearts <br />
            <span className="text-orange-500">Grow with God</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            A safe, fun, and beautiful place for children to learn about Bible truths through videos, activities, and music.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => setView(View.KIDS)}
              className="px-10 py-5 bg-orange-500 hover:bg-orange-600 text-white font-black text-xl rounded-2xl shadow-xl shadow-orange-200 transition-all hover:scale-105"
            >
              Start Exploring! 🚀
            </button>
            <button 
              onClick={() => setView(View.PARENTS)}
              className="px-10 py-5 bg-white border-4 border-blue-200 text-blue-500 hover:bg-blue-50 font-black text-xl rounded-2xl transition-all"
            >
              For Parents 👨‍👩‍👧‍👦
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-200 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-40 -right-20 w-60 h-60 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
      </section>

      {/* Purpose Cards */}
      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {[
          { icon: '🎨', title: 'Fun Activities', desc: 'Creative coloring, puzzles, and quizzes that make learning exciting.', color: 'bg-pink-50' },
          { icon: '🎬', title: 'Safe Videos', desc: 'Curated stories and songs that inspire and teach values.', color: 'bg-blue-50' },
          { icon: '🤝', title: 'Family Values', desc: 'Built to support parents in guiding their children\'s spiritual journey.', color: 'bg-green-50' },
        ].map((card, i) => (
          <div key={i} className={`${card.color} p-8 rounded-3xl border-b-4 border-slate-200 hover:translate-y-[-4px] transition-transform`}>
            <div className="text-4xl mb-4">{card.icon}</div>
            <h3 className="text-2xl font-kids font-extrabold mb-3">{card.title}</h3>
            <p className="text-slate-600 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </section>

      {/* Trust Section */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-kids font-extrabold mb-12">Who We Serve</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Children', role: 'Watch & Learn' },
              { label: 'Parents', role: 'Guide & Trust' },
              { label: 'Partners', role: 'Support & Build' },
              { label: 'Ministries', role: 'Share & Grow' },
            ].map((p, i) => (
              <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="font-bold text-slate-800 text-lg">{p.label}</div>
                <div className="text-slate-500 text-sm">{p.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
