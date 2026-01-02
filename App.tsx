
import React, { useState } from 'react';
import { View } from './types';
import Navbar from './components/Navbar';
import Home from './views/Home';
import ChildrenSection from './views/ChildrenSection';
import ParentsSection from './views/ParentsSection';
import PartnersSection from './views/PartnersSection';

const App: React.FC = () => {
  const [currentView, setView] = useState<View>(View.HOME);

  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <Home setView={setView} />;
      case View.KIDS:
        return <ChildrenSection />;
      case View.PARENTS:
        return <ParentsSection />;
      case View.PARTNERS:
        return <PartnersSection />;
      case View.ABOUT:
        return (
          <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-8">
            <h1 className="text-4xl font-kids font-black">About Little Seeds</h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              We are a group of educators, artists, and ministers who believe in the power of digital storytelling to shape the next generation. Our belief is rooted in the simple truth that God loves every child.
            </p>
            <div className="aspect-video bg-slate-200 rounded-3xl overflow-hidden">
               <img src="https://picsum.photos/seed/about/1200/600" className="w-full h-full object-cover" />
            </div>
          </div>
        );
      case View.CONTACT:
        return (
          <div className="max-w-xl mx-auto px-4 py-20">
            <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-lg">
              <h2 className="text-3xl font-kids font-black mb-8 text-center">Let's Talk! 💌</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Name</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                  <input type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                  <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100"></textarea>
                </div>
                <button className="w-full py-4 bg-orange-500 text-white font-black rounded-2xl shadow-lg shadow-orange-100 hover:scale-[1.02] transition-transform">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        );
      default:
        return <Home setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans antialiased">
      <Navbar currentView={currentView} setView={setView} />
      
      <main className="flex-1">
        {renderView()}
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-orange-500 p-1.5 rounded-lg">🌱</div>
              <span className="text-xl font-kids font-extrabold tracking-tight">LittleSeeds</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Safe digital content designed to help children grow in faith and character.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer" onClick={() => setView(View.HOME)}>Home</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setView(View.KIDS)}>Kids Corner</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setView(View.PARENTS)}>Parent Guidance</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Safety</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
              <li>Moderation Guidelines</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Connect</h4>
            <div className="flex gap-4">
              {['FB', 'IG', 'YT'].map(social => (
                <div key={social} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs cursor-pointer hover:bg-slate-700">
                  {social}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
          &copy; {new Date().getFullYear()} Little Seeds Digital Ministry. Built with love for the little ones.
        </div>
      </footer>
    </div>
  );
};

export default App;
