import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Route, Routes, Link, useLocation } from 'react-router-dom';
import { 
  Home, Search, PlusCircle, MessageCircle, User, 
  MapPin, Bell, Menu, Search as SearchIcon,
  Filter, Heart, Share2, Phone, Sun, Moon
} from 'lucide-react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

import Splash from './components/Splash';
import PostWizard from './components/PostWizard';
import { CATEGORIES, FEATURED_LISTINGS, JOB_LISTINGS } from './constants';
import { Listing, Job } from './types';

// --- Components within App.tsx for simplicity as per single-file logic constraint for smaller components ---

interface NavbarProps {
  toggleSidebar: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleSidebar, isDarkMode, toggleTheme }) => (
  <div className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center justify-between transition-colors duration-300">
    <div className="flex items-center gap-3">
      <button onClick={toggleSidebar} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full md:hidden transition-colors">
        <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
      </button>
      <span className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-ethio-green via-ethio-yellow to-ethio-red">
        ETHIO🛍
      </span>
    </div>
    <div className="flex items-center gap-3">
      <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer transition-colors w-64">
        <SearchIcon size={16} className="mr-2" />
        Search items, cars, jobs...
      </div>
      
      <button 
        onClick={toggleTheme}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-700 dark:text-gray-300"
      >
        {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </button>

      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full relative transition-colors">
        <Bell className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-ethio-red rounded-full border border-white dark:border-gray-900"></span>
      </button>
    </div>
  </div>
);

const BottomNav = ({ onPostClick }: { onPostClick: () => void }) => {
  const location = useLocation();
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Explore', path: '/explore' },
    { icon: PlusCircle, label: 'Sell', path: '#', action: onPostClick, primary: true },
    { icon: MessageCircle, label: 'Chat', path: '/chat' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pb-safe pt-2 px-2 flex justify-around items-end z-30 pb-4 md:hidden transition-colors duration-300">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <div key={item.label} className="flex flex-col items-center w-full">
            {item.primary ? (
              <button 
                onClick={item.action}
                className="relative -top-6 bg-ethio-green text-white p-4 rounded-full shadow-lg shadow-green-200 dark:shadow-green-900/30 hover:scale-105 transition transform"
              >
                <item.icon size={24} />
              </button>
            ) : (
              <Link to={item.path} className={`flex flex-col items-center p-2 ${isActive ? 'text-ethio-green' : 'text-gray-400 dark:text-gray-500'}`}>
                <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] mt-1 font-medium">{item.label}</span>
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
};

const ListingCard: React.FC<{ item: Listing }> = ({ item }) => (
  <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-md transition duration-300 border border-gray-100 dark:border-gray-800 overflow-hidden group">
    <div className="relative h-48 bg-gray-200 dark:bg-gray-800 overflow-hidden">
      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
      <button className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-black/60 backdrop-blur rounded-full text-gray-600 dark:text-gray-300 hover:text-red-500 transition">
        <Heart size={18} />
      </button>
      {item.isFeatured && (
        <span className="absolute top-3 left-3 bg-ethio-yellow text-black text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
          Featured
        </span>
      )}
    </div>
    <div className="p-4">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1">{item.title}</h3>
      </div>
      <p className="text-ethio-green font-extrabold text-lg mb-2">
        {item.price.toLocaleString()} <span className="text-xs text-gray-500 dark:text-gray-400 font-normal">{item.currency}</span>
      </p>
      <div className="flex items-center text-gray-400 dark:text-gray-500 text-xs mb-3">
        <MapPin size={12} className="mr-1" />
        {item.location}
      </div>
      <div className="border-t border-gray-100 dark:border-gray-800 pt-3 flex justify-between items-center">
         <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-[10px] font-bold text-gray-600 dark:text-gray-300">
                {item.seller.name.charAt(0)}
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-[80px]">{item.seller.name}</span>
         </div>
         <button className="text-ethio-green text-xs font-bold border border-ethio-green px-3 py-1 rounded-full hover:bg-ethio-green hover:text-white transition">
            Contact
         </button>
      </div>
    </div>
  </div>
);

const JobCard: React.FC<{ job: Job }> = ({ job }) => (
  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-100 dark:border-gray-800 shadow-sm flex items-start gap-4 hover:border-ethio-green/50 transition">
    <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-lg object-cover bg-gray-100 dark:bg-gray-800" />
    <div className="flex-1">
      <h4 className="font-bold text-gray-900 dark:text-gray-100">{job.title}</h4>
      <p className="text-sm text-gray-600 dark:text-gray-400">{job.company}</p>
      <div className="flex flex-wrap gap-2 mt-2">
        <span className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">{job.type}</span>
        <span className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-medium">{job.salaryRange}</span>
      </div>
    </div>
    <span className="text-xs text-gray-400 whitespace-nowrap">{job.postedAt}</span>
  </div>
);

// --- Pages ---

const HomePage = () => (
  <div className="pb-24 space-y-6">
    {/* Hero Section */}
    <div className="relative bg-gray-900 text-white p-6 rounded-3xl mx-4 mt-4 overflow-hidden shadow-xl shadow-green-900/20">
        <div className="absolute inset-0 bg-gradient-to-r from-ethio-green to-emerald-800 opacity-90"></div>
        <div className="absolute right-0 bottom-0 opacity-20 translate-x-10 translate-y-10">
            <div className="w-40 h-40 bg-yellow-400 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">Sell fast. Buy smart.</h2>
            <p className="text-green-100 text-sm mb-4 max-w-[80%]">Ethiopia's #1 marketplace for everything you need.</p>
            <button className="bg-white text-ethio-green px-6 py-2 rounded-full text-sm font-bold hover:bg-gray-50 transition">
                Start Selling
            </button>
        </div>
    </div>

    {/* Categories */}
    <div>
      <div className="flex justify-between px-6 items-center mb-4">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white">Categories</h3>
        <Link to="/explore" className="text-ethio-green text-sm font-medium">See All</Link>
      </div>
      <div className="flex gap-4 overflow-x-auto px-6 pb-2 hide-scrollbar">
        {CATEGORIES.map(cat => (
          <div key={cat.id} className="flex flex-col items-center gap-2 min-w-[72px]">
            <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex items-center justify-center shadow-sm transition-colors">
               <div className="text-gray-700 dark:text-gray-300 text-xs font-bold">{cat.name.charAt(0)}</div>
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Featured Listings */}
    <div className="px-4">
       <h3 className="font-bold text-lg mb-4 px-2 text-gray-900 dark:text-white">Featured Today</h3>
       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {FEATURED_LISTINGS.map(item => <ListingCard key={item.id} item={item} />)}
       </div>
    </div>

    {/* Recent Jobs */}
    <div className="px-4">
        <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">Latest Jobs</h3>
            <span className="text-ethio-green text-sm">View Jobs</span>
        </div>
        <div className="space-y-3">
            {JOB_LISTINGS.map(job => <JobCard key={job.id} job={job} />)}
        </div>
    </div>
  </div>
);

const ExplorePage = () => (
    <div className="pb-24 px-4 pt-4">
        <div className="flex gap-3 mb-6">
            <button className="flex-1 bg-ethio-green text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                <Filter size={16} /> Filter
            </button>
            <button className="flex-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm font-medium transition-colors">
                Sort by
            </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
            {FEATURED_LISTINGS.map(item => <ListingCard key={item.id + 'exp'} item={item} />)}
            {FEATURED_LISTINGS.map(item => <ListingCard key={item.id + 'dup'} item={{...item, id: item.id + 'dup'}} />)}
        </div>
    </div>
);

const ChatPage = () => (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-white dark:bg-gray-900 transition-colors">
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4 transition-colors">
                <MessageCircle className="w-10 h-10 text-gray-300 dark:text-gray-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300">No messages yet</h3>
            <p className="text-sm dark:text-gray-500">Contact a seller to start a conversation about an item.</p>
        </div>
    </div>
);

const ProfilePage = () => {
    const data = [
      { name: 'Mon', views: 40 },
      { name: 'Tue', views: 30 },
      { name: 'Wed', views: 20 },
      { name: 'Thu', views: 27 },
      { name: 'Fri', views: 18 },
      { name: 'Sat', views: 23 },
      { name: 'Sun', views: 34 },
    ];

    return (
        <div className="pb-24 px-4 pt-6">
            <div className="flex items-center gap-4 mb-8">
                <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-gray-800 border-4 border-white dark:border-gray-900 shadow-lg overflow-hidden transition-colors">
                    <img src="https://picsum.photos/200/200" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Abebe Balcha</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Member since 2023</p>
                    <div className="flex gap-1 mt-1">
                        {[1,2,3,4,5].map(i => <span key={i} className="text-yellow-400 text-xs">★</span>)}
                        <span className="text-xs text-gray-400 ml-1">(4.8)</span>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 mb-6 transition-colors">
                <h3 className="font-bold mb-4 flex items-center justify-between text-gray-900 dark:text-white">
                    Listing Views
                    <span className="text-xs font-normal text-gray-400">Last 7 days</span>
                </h3>
                <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis dataKey="name" hide />
                            <Tooltip 
                              cursor={{fill: 'transparent'}} 
                              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            />
                            <Bar dataKey="views" fill="#009A44" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="space-y-2">
                <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl transition-colors">
                    <span className="font-medium text-gray-900 dark:text-white">My Listings</span>
                    <span className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-2 py-1 rounded text-xs font-bold">12</span>
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl transition-colors">
                    <span className="font-medium text-gray-900 dark:text-white">Saved Items</span>
                    <Heart size={16} className="text-gray-400" />
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl text-red-500 transition-colors">
                    <span className="font-medium">Log Out</span>
                </button>
            </div>
        </div>
    );
}

// --- Main App Shell ---

const App: React.FC = () => {
  const [splashComplete, setSplashComplete] = useState(false);
  const [showPostWizard, setShowPostWizard] = useState(false);
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check local storage or system preference
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  if (!splashComplete) {
    return <Splash onComplete={() => setSplashComplete(true)} />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-slate-800 dark:text-gray-100 font-sans transition-colors duration-300">
        <Navbar toggleSidebar={() => {}} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        
        <div className="max-w-7xl mx-auto w-full">
           <Routes>
             <Route path="/" element={<HomePage />} />
             <Route path="/explore" element={<ExplorePage />} />
             <Route path="/chat" element={<ChatPage />} />
             <Route path="/profile" element={<ProfilePage />} />
           </Routes>
        </div>

        {showPostWizard && <PostWizard onClose={() => setShowPostWizard(false)} />}
        
        <BottomNav onPostClick={() => setShowPostWizard(true)} />
      </div>
    </Router>
  );
};

export default App;