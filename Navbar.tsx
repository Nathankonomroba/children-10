
import React from 'react';
import { View } from '../types';
import { Home, Heart, Baby, Users, Mail, Info } from 'lucide-react';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: View.HOME, label: 'Home', icon: Home, color: 'text-orange-500' },
    { id: View.KIDS, label: 'Kids Corner', icon: Baby, color: 'text-blue-500' },
    { id: View.PARENTS, label: 'Parents', icon: Heart, color: 'text-red-500' },
    { id: View.PARTNERS, label: 'Partners', icon: Users, color: 'text-purple-500' },
    { id: View.ABOUT, label: 'About', icon: Info, color: 'text-green-500' },
    { id: View.CONTACT, label: 'Contact', icon: Mail, color: 'text-yellow-600' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-yellow-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setView(View.HOME)}
          >
            <div className="bg-orange-500 p-2 rounded-xl group-hover:rotate-6 transition-transform">
              <span className="text-2xl">🌱</span>
            </div>
            <span className="text-2xl font-kids font-extrabold text-slate-700 tracking-tight">
              Little<span className="text-orange-500">Seeds</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all duration-200 ${
                  currentView === item.id 
                    ? `bg-slate-100 ${item.color}` 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <button className="md:hidden bg-slate-100 p-2 rounded-xl">
            <span className="text-2xl">🍔</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
