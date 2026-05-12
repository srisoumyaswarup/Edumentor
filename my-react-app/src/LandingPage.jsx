import React, { useState, useEffect } from 'react';
import { 
  BookOpen, GraduationCap, MapPin, Banknote, Search, ChevronDown, 
  ArrowRight, Star, BadgeCheck, Play, Calendar, Music, Globe, 
  TrendingUp, Code, MonitorPlay, ChevronLeft, Moon, Sun
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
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
  const categories = [
    { title: "CBSE / ICSE Tuition", desc: "Class 6-12 Mastery in Maths, Science, and English.", icon: <GraduationCap className="w-12 h-12 opacity-20 absolute bottom-4 right-4" />, bg: "bg-purple-500", text: "text-white", span: "col-span-1 md:col-span-2 lg:col-span-2" },
    { title: "Languages", desc: "Spoken English, Hindi, Sanskrit, French & more.", icon: <Globe className="w-12 h-12 opacity-10 absolute bottom-4 right-4" />, bg: "bg-blue-50 dark:bg-blue-900/30", text: "text-gray-800 dark:text-gray-100", span: "col-span-1" },
    { title: "Extracurriculars", desc: "Classical Music, Keyboard, Art & Chess.", icon: <Music className="w-12 h-12 opacity-10 absolute bottom-4 right-4" />, bg: "bg-slate-50 dark:bg-gray-800", text: "text-gray-800 dark:text-gray-100", span: "col-span-1" },
    { title: "JEE, NEET & UPSC", desc: "Top faculty for Engineering, Medical & Civil Services.", icon: <TrendingUp className="w-12 h-12 opacity-10 absolute bottom-4 right-4" />, bg: "bg-slate-50 dark:bg-gray-800", text: "text-gray-800 dark:text-gray-100", span: "col-span-1 md:col-span-1 lg:col-span-1" },
    { title: "Coding & Tech", desc: "Python, Web Development, Data Science, and AI.", icon: <Code className="w-12 h-12 opacity-10 absolute bottom-4 right-4" />, bg: "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700", text: "text-gray-800 dark:text-gray-100", span: "col-span-1 md:col-span-2 lg:col-span-3", action: "Start Coding" },
  ];

  const tutors = [
    { name: "Dr. Anjali Sharma", title: "PhD in Mathematics", price: "₹800/hr", rating: 4.9, img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", tags: ["CLASS 12", "CALCULUS"] },
    { name: "Rahul Verma", title: "B.Tech IIT Delhi", price: "₹1200/hr", rating: 5.0, img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", tags: ["PHYSICS", "JEE ADVANCED"] },
    { name: "Priya Desai", title: "Communication Expert", price: "₹500/hr", rating: 4.8, img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", tags: ["SPOKEN ENGLISH", "IELTS"] },
    { name: "Vikram Singh", title: "NEET Biology Specialist", price: "₹1000/hr", rating: 4.9, img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", tags: ["BIOLOGY", "NEET PREP"] }
  ];

  const steps = [
    { title: "1. Search", desc: "Browse verified tutors by subject, city, availability, and budget to find your perfect match.", icon: <Search className="w-6 h-6 text-blue-600 dark:text-blue-400" /> },
    { title: "2. Compare", desc: "Review detailed profiles, watch demo videos, and read authentic student testimonials.", icon: <MonitorPlay className="w-6 h-6 text-blue-600 dark:text-blue-400" /> },
    { title: "3. Book", desc: "Schedule your session and pay securely via UPI or Cards. Start learning immediately.", icon: <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" /> }
  ];

  const testimonials = [
    { name: "Rohan Gupta", role: "Class 12 Student", quote: "I was struggling with Board Exam prep. Within 5 sessions with Anjali ma'am, I gained so much confidence. Best platform for CBSE students!", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
    { name: "Sneha Reddy", role: "Working Professional", quote: "Finding a flexible Spoken English tutor who could work around my IT job timings in Bengaluru was tough until I found EduMentor.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
    { name: "Kavita Iyer", role: "Parent", quote: "The Coding curriculum Rahul prepared for my son was exactly what he needed. Highly structured and kept him engaged completely.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 font-sans text-gray-800 dark:text-gray-100 min-h-screen transition-colors duration-300">
      
      {/* Navigation */}
      <nav className="border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center cursor-pointer">
              <Link to="/" className="text-blue-600 dark:text-blue-400 font-bold text-2xl tracking-tight hover:text-blue-700 transition">EduMentor</Link>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link to="/tutors" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium pb-1 transition">Find Tutors</Link>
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

      {/* Hero Section */}
      <main className="relative overflow-hidden bg-slate-50 dark:bg-gray-800/50 pt-16 pb-24 transition-colors duration-300">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-50 dark:bg-indigo-900/20 rounded-bl-[100px] -z-10 transform translate-x-1/4 -translate-y-10 transition-colors duration-300"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl lg:pr-10 transition-colors duration-300">
                <span className="block">Find the Right Tutor Near You</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 sm:mt-5 max-w-lg lg:pr-8 transition-colors duration-300">
                Connect with India's top mentors and certified educators for personalized 1-on-1 learning that fits your schedule and budget.
              </p>
              
              <div className="mt-10 bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-2xl border border-gray-100 dark:border-gray-700 p-4 flex flex-wrap gap-4 items-center transition-colors duration-300">
                <div className="flex-1 min-w-[120px] border-r border-gray-200 dark:border-gray-700 px-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Subject</label>
                  <div className="flex items-center text-gray-700 dark:text-gray-200">
                    <BookOpen className="text-blue-600 dark:text-blue-400 mr-2 w-4 h-4" />
                    <input type="text" placeholder="Physics, English..." className="w-full focus:outline-none text-sm font-medium bg-transparent placeholder-gray-400 dark:placeholder-gray-500" />
                  </div>
                </div>
                <div className="flex-1 min-w-[120px] border-r border-gray-200 dark:border-gray-700 px-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Board / Exam</label>
                  <div className="flex items-center text-gray-700 dark:text-gray-200 cursor-pointer">
                    <GraduationCap className="text-blue-600 dark:text-blue-400 mr-2 w-4 h-4" />
                    <span className="text-sm font-medium">CBSE</span>
                    <ChevronDown className="ml-auto text-gray-400 dark:text-gray-500 w-4 h-4" />
                  </div>
                </div>
                <div className="flex-1 min-w-[120px] px-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Budget</label>
                  <div className="flex items-center text-gray-700 dark:text-gray-200 cursor-pointer">
                    <Banknote className="text-blue-600 dark:text-blue-400 mr-2 w-4 h-4" />
                    <span className="text-sm font-medium">₹500 - ₹2000/hr</span>
                    <ChevronDown className="ml-auto text-gray-400 dark:text-gray-500 w-4 h-4" />
                  </div>
                </div>
                <div className="pl-2">
                  <Link to="/tutors" className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition shadow-md flex items-center justify-center">
                    <Search className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
              <div className="relative mx-auto w-full rounded-2xl shadow-2xl dark:shadow-blue-900/10 lg:max-w-md overflow-hidden">
                <img className="w-full h-full object-cover rounded-2xl" src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students learning together" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Explore Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">Explore Categories</h2>
            <p className="text-gray-600 dark:text-gray-400 transition-colors">Find specialized expertise across hundreds of subjects.</p>
          </div>
          <Link to="/tutors" className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 transition-colors flex items-center">
            View all subjects <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <div key={index} className={`relative p-8 rounded-3xl overflow-hidden ${cat.bg} ${cat.text} ${cat.span} hover:-translate-y-1 transition-all duration-300 shadow-sm cursor-pointer`}>
              <h3 className="text-xl font-bold mb-2 relative z-10">{cat.title}</h3>
              <p className="opacity-90 relative z-10 max-w-sm">{cat.desc}</p>
              {cat.icon}
              {cat.action && (
                <div className="mt-6">
                  <span className="bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-medium px-4 py-2 rounded-lg text-sm transition-colors">{cat.action}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Tutors */}
      <section className="py-20 bg-slate-50 dark:bg-gray-800/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">Featured Tutors</h2>
              <p className="text-gray-600 dark:text-gray-400 transition-colors">Top-rated educators based on student reviews.</p>
            </div>
            <a href="#" className="text-blue-600 dark:text-blue-400 font-medium flex items-center hover:text-blue-800 transition-colors">
              Filter by availability <ChevronDown className="w-4 h-4 ml-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {tutors.map((tutor, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-all duration-300">
                <div className="relative h-48">
                  <img src={tutor.img} alt={tutor.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-gray-800 dark:text-gray-100 flex items-center">
                    <BadgeCheck className="w-3 h-3 text-blue-600 dark:text-blue-400 mr-1" /> VERIFIED
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white dark:bg-gray-900 font-bold text-blue-600 dark:text-blue-400 px-3 py-1 rounded shadow-sm">
                    {tutor.price}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{tutor.name}</h3>
                    <div className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
                      {tutor.rating}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{tutor.title}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {tutor.tags.map(tag => (
                      <span key={tag} className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="w-full py-2.5 border-2 border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 rounded-xl font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                    Book Trial Lesson
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-16 transition-colors">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mb-6 shadow-inner transition-colors">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 transition-colors">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-xs transition-colors">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Loved by Students */}
      <section className="py-24 bg-indigo-50 dark:bg-gray-800/80 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">Loved by Students</h2>
            <p className="text-gray-600 dark:text-gray-400 transition-colors">See how EduMentor is helping students ace their exams across India.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-between transition-colors duration-300">
                <div>
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400" />)}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-8 italic">"{test.quote}"</p>
                </div>
                <div className="flex items-center">
                  <img src={test.img} alt={test.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{test.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 dark:bg-blue-700 rounded-[2.5rem] py-16 px-8 text-center relative overflow-hidden shadow-2xl transition-colors duration-300">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ready to start your learning journey?</h2>
            <p className="text-blue-100 text-lg mb-10">
              Join thousands of students who have already found their perfect mentor on EduMentor.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/tutors" className="bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition w-full sm:w-auto shadow-lg inline-block text-center">
                Find Your Tutor
              </Link>
              <Link to="/become-a-tutor" className="bg-transparent border border-blue-400 dark:border-blue-300 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition w-full sm:w-auto inline-block text-center">
                Become a Tutor
              </Link>
            </div>
          </div>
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
            <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Cookie Settings</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}