import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Moon, Sun, Briefcase, Users, Zap, Globe, 
  ArrowRight, ChevronRight, MapPin, Clock 
} from 'lucide-react';

export default function Careers() {
  // --- DARK MODE LOGIC --- //
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // --- MOCK DATA --- //
  const openPositions = [
    { department: "Engineering", title: "Senior React Engineer", location: "Remote (Global)", type: "Full-Time" },
    { department: "Engineering", title: "Backend Node.js Developer", location: "New York, NY", type: "Full-Time" },
    { department: "Product", title: "Senior Product Manager", location: "Remote (US)", type: "Full-Time" },
    { department: "Operations", title: "Tutor Success Specialist", location: "London, UK", type: "Contract" },
    { department: "Marketing", title: "Growth Marketing Lead", location: "Remote (Europe)", type: "Full-Time" }
  ];

  const values = [
    { icon: <Zap className="w-6 h-6 text-yellow-500" />, title: "Move Fast & Innovate", desc: "We believe in rapid iteration and shipping features that make a real difference in how people learn." },
    { icon: <Users className="w-6 h-6 text-blue-500" />, title: "Empower Educators", desc: "Everything we build is designed to give tutors the tools they need to succeed and earn a living." },
    { icon: <Globe className="w-6 h-6 text-green-500" />, title: "Accessible to All", desc: "Education shouldn't have borders. We are building a truly global classroom for every time zone." }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 font-sans text-gray-800 dark:text-gray-100 min-h-screen transition-colors duration-300 pb-20">
      
      {/* Navigation */}
      <nav className="border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center cursor-pointer">
              <Link to="/" className="text-blue-600 dark:text-blue-400 font-bold text-2xl tracking-tight hover:text-blue-700 transition">
                EduMentor
              </Link>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link to="/tutors" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium pb-1 transition">Find Tutors</Link>
              <Link to="/how-it-works" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium pb-1 transition">How it Works</Link>
              <Link to="/become-a-tutor" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium pb-1 transition">Become a Tutor</Link>
              {/* This tab is now active! */}
              <Link to="/careers" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 font-medium pb-1 transition">Join Our Team</Link>
            </div>
            <div className="flex items-center space-x-6">
              <button onClick={toggleDarkMode} className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition" aria-label="Toggle Dark Mode">
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <a href="#" className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 transition">Log In</a>
              <a href="#" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition duration-200">Sign Up</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative overflow-hidden pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full font-medium text-sm mb-6 border border-blue-100 dark:border-blue-800">
            <Briefcase className="w-4 h-4" />
            <span>We are hiring globally!</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 transition-colors">
            Help us build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">future of learning.</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto transition-colors">
            We're a passionate team of engineers, educators, and creators on a mission to make 1-on-1 personalized tutoring accessible to everyone, everywhere.
          </p>
        </div>
      </main>

      {/* Core Values */}
      <section className="py-20 bg-slate-50 dark:bg-gray-800/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 transition-colors">Our Core Values</h2>
            <p className="text-gray-600 dark:text-gray-400 transition-colors">The principles that guide how we build, hire, and work together.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-slate-50 dark:bg-gray-700 rounded-xl flex items-center justify-center mb-6 border border-gray-100 dark:border-gray-600">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 transition-colors">{val.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 transition-colors">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions List */}
      <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10 border-b border-gray-200 dark:border-gray-700 pb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">Open Positions</h2>
            <p className="text-gray-600 dark:text-gray-400 transition-colors">Find your next big opportunity at EduMentor.</p>
          </div>
        </div>

        <div className="space-y-4">
          {openPositions.map((job, index) => (
            <div key={index} className="group bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-1">{job.department}</p>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{job.title}</h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {job.location}</span>
                  <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {job.type}</span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <button className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 dark:bg-gray-700 text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cannot find role CTA */}
        <div className="mt-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-8 text-center border border-indigo-100 dark:border-indigo-900/50">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Don't see a perfect fit?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">We are always looking for talented people. Send us your resume and we'll keep you in mind.</p>
          <button className="bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 px-6 py-2.5 rounded-xl font-bold border border-indigo-200 dark:border-gray-600 hover:shadow-md transition">
            Submit Open Application
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-gray-800 py-10 mt-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-blue-600 dark:text-blue-400 font-bold text-2xl tracking-tight block mb-2">EduMentor</span>
            <p className="text-sm text-gray-500 dark:text-gray-400">© 2026 EduMentor Marketplace. All rights reserved.</p>
          </div>
          <div className="flex space-x-6 text-sm text-gray-500 dark:text-gray-400">
            <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Contact Us</a>
          </div>
        </div>
      </footer>

    </div>
  );
}