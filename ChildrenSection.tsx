
import React, { useState, useEffect } from 'react';
import { VIDEOS, ACTIVITIES } from '../constants';
import { Play, Star, BookOpen, PenTool, Sparkles } from 'lucide-react';
import { explainVerseForKids, generateDailyChallenge } from '../services/geminiService';
import { VerseExplanation } from '../types';

const ChildrenSection: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState(VIDEOS[0]);
  const [verseInfo, setVerseInfo] = useState<VerseExplanation | null>(null);
  const [dailyChallenge, setDailyChallenge] = useState<string>('');
  const [loadingVerse, setLoadingVerse] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoadingVerse(true);
      const challenge = await generateDailyChallenge();
      setDailyChallenge(challenge);
      
      const info = await explainVerseForKids("John 15:12 - My command is this: Love each other as I have loved you.");
      setVerseInfo(info);
      setLoadingVerse(false);
    }
    loadData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
      {/* Daily Sparkle */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-8 rounded-3xl shadow-lg text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="animate-pulse" />
            <h2 className="text-2xl font-kids font-black uppercase tracking-wider">Today's Special Sparkle</h2>
          </div>
          <p className="text-3xl font-kids font-bold mb-4">"{dailyChallenge}"</p>
          <p className="opacity-90">Can you do this today to share God's light?</p>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
          <Sparkles size={120} />
        </div>
      </div>

      {/* Video Theater */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-blue-500 text-white p-2 rounded-xl">
            <Play fill="white" />
          </div>
          <h2 className="text-3xl font-kids font-extrabold text-slate-800">Story Theater</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="aspect-video bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative group">
              <img 
                src={selectedVideo.thumbnail} 
                alt={selectedVideo.title} 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="bg-white/90 p-6 rounded-full shadow-lg hover:scale-110 transition-transform">
                  <Play size={48} className="text-blue-500 ml-1" fill="currentColor" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-2xl font-kids font-bold text-white">{selectedVideo.title}</h3>
                <p className="text-white/80">{selectedVideo.description}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-kids font-bold text-slate-700">Watch More</h4>
            <div className="grid gap-4">
              {VIDEOS.map(video => (
                <button 
                  key={video.id}
                  onClick={() => setSelectedVideo(video)}
                  className={`flex gap-4 p-3 rounded-2xl transition-all text-left ${
                    selectedVideo.id === video.id ? 'bg-blue-50 border-2 border-blue-200' : 'hover:bg-slate-100'
                  }`}
                >
                  <img src={video.thumbnail} className="w-24 h-16 rounded-lg object-cover" />
                  <div>
                    <div className="font-bold text-slate-800 text-sm line-clamp-1">{video.title}</div>
                    <div className="text-slate-500 text-xs mt-1">{video.duration}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Memory Verse Block */}
      <section className="bg-blue-600 rounded-3xl p-8 text-white">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="text-center md:text-left md:flex-1">
            <div className="inline-block bg-blue-400 px-4 py-1 rounded-full text-sm font-bold mb-4 uppercase">Verse to Remember</div>
            {loadingVerse ? (
              <div className="animate-pulse space-y-4">
                <div className="h-8 bg-blue-500 rounded w-3/4 mx-auto md:mx-0"></div>
                <div className="h-4 bg-blue-500 rounded w-1/2 mx-auto md:mx-0"></div>
              </div>
            ) : verseInfo ? (
              <>
                <h3 className="text-4xl font-kids font-black mb-6 leading-tight">"{verseInfo.verse}"</h3>
                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20">
                  <p className="text-xl italic mb-4 opacity-90">{verseInfo.explanation}</p>
                  <div className="font-bold text-yellow-300">⭐ {verseInfo.simpleLesson}</div>
                </div>
              </>
            ) : (
              <p>Let's learn a verse together!</p>
            )}
          </div>
          <div className="w-64 h-64 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
            <BookOpen size={100} className="text-white/40" />
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-green-500 text-white p-2 rounded-xl">
            <PenTool />
          </div>
          <h2 className="text-3xl font-kids font-extrabold text-slate-800">Creative Fun</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ACTIVITIES.map(activity => (
            <div key={activity.id} className="group bg-white rounded-3xl border-2 border-slate-100 p-4 hover:border-green-200 transition-all shadow-sm hover:shadow-xl">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-slate-100">
                <img src={activity.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="px-2">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-kids font-bold text-slate-800">{activity.title}</h3>
                  <span className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-500 uppercase">{activity.type}</span>
                </div>
                <p className="text-slate-500 text-sm mb-6">{activity.description}</p>
                <button className="w-full py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 transition-colors">
                  Start Now
                </button>
              </div>
            </div>
          ))}
          <div className="bg-green-50 rounded-3xl border-2 border-dashed border-green-200 p-8 flex flex-col items-center justify-center text-center">
            <div className="text-4xl mb-4">🌟</div>
            <h3 className="text-xl font-kids font-bold text-green-700 mb-2">More Coming Soon!</h3>
            <p className="text-green-600/70 text-sm">We are planting more seeds for you to explore.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChildrenSection;
