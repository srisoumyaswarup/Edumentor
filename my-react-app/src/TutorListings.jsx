import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, ChevronDown, Star, BadgeCheck, Heart, UserPlus, 
  ChevronLeft, ChevronRight, Moon, Sun 
} from 'lucide-react';

export default function TutorListings() {
  // --- UPGRADED GLOBAL DARK MODE LOGIC --- //
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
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

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // --- INDIAN LOCALIZED DATA --- //
  const tutors = [
    {
      id: 1, name: "Dr. Anjali Sharma", title: "Verified Mathematics Tutor", price: "₹800", rating: "4.9", reviews: "124",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tags: ["CALCULUS", "CLASS 12 CBSE", "JEE PREP"],
      desc: "Ph.D. in Mathematics with over 10 years of experience helping students excel in Board Exams and JEE."
    },
    {
      id: 2, name: "Rahul Verma", title: "B.Tech IIT Delhi", price: "₹1200", rating: "5.0", reviews: "86",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tags: ["PHYSICS", "JEE ADVANCED"],
      desc: "I specialize in making complex physics concepts easy to visualize and understand for engineering aspirants."
    },
    {
      id: 3, name: "Priya Desai", title: "Communication Specialist", price: "₹500", rating: "4.8", reviews: "210",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tags: ["SPOKEN ENGLISH", "IELTS"],
      desc: "Helping students and working professionals navigate the world of fluent English communication and interview prep."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 font-sans text-gray-800 dark:text-gray-100 pb-20 transition-colors duration-300">
      
      {/* Navigation */}
      <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <Link to="/" className="text-blue-600 dark:text-blue-400 font-bold text-2xl tracking-tight hover:text-blue-700 transition">EduMentor</Link>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link to="/tutors" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 font-medium pb-1 transition">Find Tutors</Link>
              <Link to="/how-it-works" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium pb-1 transition">How it Works</Link>
              <Link to="/become-a-tutor" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium pb-1 transition">Become a Tutor</Link>
              <Link to="/careers" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium pb-1 transition">Join Our Team</Link>
            </div>
            <div className="flex items-center space-x-6">
              <button onClick={toggleDarkMode} className="text-gray-500 dark:text-gray-400 hover:text-blue-600 transition" aria-label="Toggle Dark Mode">
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <a href="#" className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 transition">Log In</a>
              <a href="#" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition duration-200">Sign Up</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Sidebar Filters */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-8">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white transition-colors">Filters</h2>
              <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">Clear all</button>
            </div>

            {/* Subject Filter */}
            <div>
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Subject / Exam</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input type="text" placeholder="JEE, CBSE Maths..." className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:border-blue-500 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-800 dark:text-gray-100 outline-none transition-colors" />
              </div>
            </div>

            {/* Price Range Filter (RUPEE) */}
            <div>
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Price Range (Per Hour)</h3>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Min</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">₹</span>
                    <input type="number" defaultValue="200" className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl pl-7 pr-3 py-2 text-sm outline-none focus:border-blue-500 text-gray-800 dark:text-gray-100 transition-colors" />
                  </div>
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Max</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">₹</span>
                    <input type="number" defaultValue="5000" className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl pl-7 pr-3 py-2 text-sm outline-none focus:border-blue-500 text-gray-800 dark:text-gray-100 transition-colors" />
                  </div>
                </div>
              </div>
            </div>

            {/* Mode of Learning */}
            <div>
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Mode of Learning</h3>
              <div className="space-y-3">
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 focus:ring-blue-500" />
                  <span className="ml-3 text-gray-700 dark:text-gray-300 font-medium">Online Lessons</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 text-blue-600 rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 focus:ring-blue-500" />
                  <span className="ml-3 text-gray-700 dark:text-gray-300 font-medium">In-person / Home</span>
                </label>
              </div>
            </div>

            <hr className="border-gray-200 dark:border-gray-800" />

            {/* CTA Box inside Sidebar */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 rounded-2xl p-6 text-center transition-colors">
              <h4 className="text-blue-800 dark:text-blue-300 font-bold mb-2">Become a Tutor</h4>
              <p className="text-sm text-blue-600/80 dark:text-blue-400/80 mb-4">Share your knowledge and earn on your own schedule.</p>
              <Link to="/become-a-tutor" className="block w-full bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-gray-700 font-bold py-2.5 rounded-xl hover:bg-blue-600 hover:text-white dark:hover:bg-blue-700 dark:hover:text-white transition shadow-sm">
                Get Started
              </Link>
            </div>
          </div>

          {/* Right Main Content (Listings) */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-1 transition-colors">Mathematics Tutors</h1>
                <p className="text-gray-500 dark:text-gray-400 font-medium transition-colors">248 available tutors matching your filters</p>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center space-x-2">
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Sort by:</span>
                <button className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 font-bold hover:text-blue-800 transition">
                  <span>Recommended</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tutors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {tutors.map((tutor) => (
                <div key={tutor.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-all duration-300 group">
                  <div className="relative h-52">
                    <img src={tutor.img} alt={tutor.name} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 bg-white/95 dark:bg-gray-900/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-bold text-gray-800 dark:text-gray-100 flex items-center shadow-sm">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 mr-1.5" />
                      {tutor.rating} <span className="text-gray-400 font-medium ml-1">({tutor.reviews})</span>
                    </div>
                    <button className="absolute top-4 right-4 bg-white dark:bg-gray-900 p-2 rounded-full shadow-sm text-gray-400 hover:text-red-500 transition">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                        {tutor.name}
                        <BadgeCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 ml-1.5" />
                      </h3>
                      <div className="text-right">
                        <span className="text-xl font-extrabold text-blue-600 dark:text-blue-400">{tutor.price}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">/hr</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 font-medium">{tutor.title}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {tutor.tags.map(tag => (
                        <span key={tag} className="bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-6 h-10">{tutor.desc}</p>
                    
                    <button className="w-full py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-sm">
                      View Profile
                    </button>
                  </div>
                </div>
              ))}

              {/* Request a Tutor CTA */}
              <div className="bg-slate-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center p-8 text-center hover:border-blue-300 transition cursor-pointer">
                <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center mb-4 shadow-sm border border-gray-100 dark:border-gray-700">
                  <UserPlus className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Looking for something else?</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Can't find the perfect match? Let our team help you find the right tutor in India.</p>
                <button className="px-6 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-xl font-bold hover:border-gray-300 transition shadow-sm">
                  Request a Tutor
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}