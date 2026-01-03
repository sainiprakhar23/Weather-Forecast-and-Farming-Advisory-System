import React, { useEffect, useState } from 'react';
import { weatherService, advisoryService } from '../services/api';
import { WeatherData, Advisory } from '../types';
import { CloudRain, Wind, Droplets, ArrowRight, Sparkles, MapPin, Activity, ArrowUpRight, ShieldCheck, Sprout, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Wheat Farmer",
    content: "AgriWise saved my crop this season. The timely rain alert helped me postpone irrigation.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh"
  },
  {
    id: 2,
    name: "Sunita Devi",
    role: "Organic Farmer",
    content: "The expert advice on pest control was spot on. Highly recommended!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sunita"
  }
];

const Dashboard: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [advisories, setAdvisories] = useState<Advisory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchData = async () => {
        try {
          const wData = await weatherService.getWeather(30.9010, 75.8573);
          const aData = await advisoryService.getAll();
          setWeather(wData);
          setAdvisories(aData.filter(a => a.status === 'approved').slice(0, 4));
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // --- LANDING PAGE VIEW (Public) ---
  if (!isAuthenticated) {
    return (
      <div className="animate-fade-in space-y-16 pb-12">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-[2.5rem] bg-gray-900 text-white p-8 md:p-16 text-center md:text-left flex flex-col md:flex-row items-center gap-10 shadow-2xl">
          <div className="absolute top-0 right-0 w-full h-full opacity-20 bg-[url('https://images.unsplash.com/photo-1625246333195-5840507993eb?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500 rounded-full blur-3xl opacity-30"></div>
          
          <div className="relative z-10 flex-1 space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Smart Farming for a <span className="text-emerald-400">Better Future</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-xl">
              AgriWise empowers farmers with AI-driven insights, real-time weather forecasts, and expert advisory services to maximize yield and minimize risk.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/login" className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-emerald-500/30 flex items-center justify-center gap-2">
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/login" state={{ mode: 'signup' }} className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-xl font-bold transition-all flex items-center justify-center">
                Create Account
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Why Choose AgriWise?</h2>
            <p className="text-gray-500 dark:text-gray-400">Comprehensive tools for modern agriculture.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                <CloudRain className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Precision Weather</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                Hyper-local weather forecasts tailored for farming, helping you plan irrigation and harvest with confidence.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Expert Advisory</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                Get real-time alerts on pests, diseases, and crop management directly from agricultural experts.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">AI Assistant</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                Have a question? Our AI-powered assistant Dr. Green provides instant answers to all your farming queries.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="bg-gray-50 dark:bg-gray-900/50 rounded-[2.5rem] p-8 md:p-12 border border-gray-100 dark:border-gray-800">
           <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-6">
                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-semibold">
                    <Sprout className="w-4 h-4" /> Our Mission
                 </div>
                 <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Empowering Farmers with Technology</h2>
                 <p className="text-gray-600 dark:text-gray-300 text-lg">
                    We believe that access to the right information at the right time can transform agriculture. AgriWise bridges the gap between traditional farming and modern technology.
                 </p>
                 <div className="grid grid-cols-2 gap-6 pt-4">
                    <div>
                       <h4 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">5000+</h4>
                       <p className="text-gray-500 dark:text-gray-400">Farmers Connected</p>
                    </div>
                    <div>
                       <h4 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">98%</h4>
                       <p className="text-gray-500 dark:text-gray-400">Satisfaction Rate</p>
                    </div>
                 </div>
              </div>
              <div className="flex-1 h-64 md:h-80 w-full bg-gray-200 dark:bg-gray-800 rounded-2xl overflow-hidden relative shadow-inner">
                  {/* Decorative Abstract Graph */}
                  <div className="absolute bottom-0 left-0 w-full h-full flex items-end px-8 pb-8 gap-4">
                     <div className="w-1/5 h-[40%] bg-emerald-400/20 rounded-t-lg"></div>
                     <div className="w-1/5 h-[60%] bg-emerald-500/40 rounded-t-lg"></div>
                     <div className="w-1/5 h-[50%] bg-emerald-600/60 rounded-t-lg"></div>
                     <div className="w-1/5 h-[80%] bg-emerald-500 rounded-t-lg shadow-lg shadow-emerald-500/50"></div>
                     <div className="w-1/5 h-[70%] bg-emerald-400/80 rounded-t-lg"></div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-900 p-4 rounded-xl shadow-xl flex items-center gap-3">
                     <TrendingUp className="w-8 h-8 text-emerald-500" />
                     <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase">Yield Growth</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">+25%</p>
                     </div>
                  </div>
              </div>
           </div>
        </section>
      </div>
    );
  }

  // --- DASHBOARD VIEW (Authenticated) ---
  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-emerald-500 rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium animate-pulse">Loading Insights...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">
            Overview
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">Your farm's digital command center.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 rounded-full border border-gray-200 dark:border-zinc-800 shadow-sm">
          <MapPin className="w-4 h-4 text-emerald-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Punjab, India</span>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        
        {/* 1. Main Weather Card - Large Square */}
        {weather && (
          <div className="col-span-1 md:col-span-2 row-span-2 bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-800 rounded-[2.5rem] p-8 text-white relative overflow-hidden group shadow-xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-white/20 transition-all duration-700"></div>
             
             <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                   <div className="px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium border border-white/10">
                      Today's Forecast
                   </div>
                   <CloudRain className="w-12 h-12 text-white/80" />
                </div>
                
                <div className="mt-8">
                   <h2 className="text-7xl md:text-8xl font-bold tracking-tighter">{Math.round(weather.temperature)}°</h2>
                   <p className="text-2xl font-medium text-emerald-100 mt-2">{weather.condition}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/20">
                   <div>
                      <p className="text-emerald-100 text-sm mb-1 flex items-center gap-1"><Wind className="w-3 h-3" /> Wind</p>
                      <p className="text-xl font-semibold">{weather.windSpeed} <span className="text-xs opacity-70">km/h</span></p>
                   </div>
                   <div>
                      <p className="text-emerald-100 text-sm mb-1 flex items-center gap-1"><Droplets className="w-3 h-3" /> Humidity</p>
                      <p className="text-xl font-semibold">{weather.humidity}<span className="text-xs opacity-70">%</span></p>
                   </div>
                   <div>
                      <p className="text-emerald-100 text-sm mb-1 flex items-center gap-1"><CloudRain className="w-3 h-3" /> Rain</p>
                      <p className="text-xl font-semibold">{weather.rainfall}<span className="text-xs opacity-70">mm</span></p>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* 2. Quick Actions / AI - Tall Card */}
        <div className="col-span-1 row-span-2 bg-black dark:bg-white text-white dark:text-black rounded-[2.5rem] p-8 flex flex-col justify-between relative overflow-hidden shadow-xl group">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10 dark:to-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
           
           <div>
              <div className="w-12 h-12 bg-white/20 dark:bg-black/10 rounded-2xl flex items-center justify-center mb-6">
                 <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Ask AI</h3>
              <p className="text-white/60 dark:text-black/60 text-sm leading-relaxed">
                 Instant answers for crop diseases, fertilizers, and more.
              </p>
           </div>

           <Link to="/chat" className="mt-6 w-full py-4 bg-white dark:bg-black text-black dark:text-white rounded-xl font-bold text-center flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Start Chat <ArrowRight className="w-4 h-4" />
           </Link>
        </div>

        {/* 3. Stat Card 1 */}
        <div className="col-span-1 bg-white dark:bg-zinc-900 rounded-[2rem] p-6 border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center">
           <div className="flex items-center gap-3 mb-2 text-gray-500 dark:text-gray-400">
              <Activity className="w-5 h-5" />
              <span className="text-sm font-medium">Crop Health</span>
           </div>
           <p className="text-3xl font-bold text-gray-900 dark:text-white">Good</p>
           <p className="text-xs text-green-500 mt-1 font-medium">+4% from last week</p>
        </div>

        {/* 4. Stat Card 2 */}
        <div className="col-span-1 bg-white dark:bg-zinc-900 rounded-[2rem] p-6 border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center">
           <div className="flex items-center gap-3 mb-2 text-gray-500 dark:text-gray-400">
               <div className="w-2 h-2 rounded-full bg-orange-500"></div>
               <span className="text-sm font-medium">Alerts</span>
           </div>
           <p className="text-3xl font-bold text-gray-900 dark:text-white">{advisories.length}</p>
           <p className="text-xs text-gray-400 mt-1 font-medium">Active advisories</p>
        </div>

        {/* 5. Recent Advisories List - Wide Card */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-zinc-800 shadow-sm relative overflow-hidden">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Advisories</h3>
              <Link to="/advisories" className="w-10 h-10 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                 <ArrowUpRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </Link>
           </div>
           
           <div className="space-y-4">
              {advisories.length === 0 ? (
                 <p className="text-gray-500">No active advisories at the moment.</p>
              ) : (
                 advisories.map((advisory) => (
                    <div key={advisory.id} className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-zinc-800">
                       <div className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center ${
                          advisory.severity === 'high' ? 'bg-red-100 text-red-600 dark:bg-red-900/20' : 
                          'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20'
                       }`}>
                          <span className="font-bold text-xs uppercase">{advisory.crop.substring(0, 2)}</span>
                       </div>
                       <div className="flex-1">
                          <div className="flex justify-between items-start">
                             <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{advisory.title}</h4>
                             <span className="text-xs text-gray-400 bg-gray-100 dark:bg-zinc-800 px-2 py-1 rounded-md">{advisory.date}</span>
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">{advisory.content}</p>
                       </div>
                    </div>
                 ))
              )}
           </div>
        </div>

        {/* 6. Testimonials / Community - Vertical Scroll */}
        <div className="col-span-1 bg-gray-50 dark:bg-zinc-800/50 rounded-[2.5rem] p-6 border border-gray-100 dark:border-zinc-800">
           <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Community</h3>
           <div className="space-y-3">
              {TESTIMONIALS.map((t) => (
                 <div key={t.id} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl text-sm shadow-sm border border-gray-100 dark:border-zinc-800/50">
                    <p className="text-gray-600 dark:text-gray-300 italic mb-2">"{t.content}"</p>
                    <div className="flex items-center gap-2">
                       <img src={t.image} alt={t.name} className="w-6 h-6 rounded-full bg-gray-200" />
                       <span className="text-xs font-bold text-gray-900 dark:text-white">{t.name}</span>
                    </div>
                 </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;