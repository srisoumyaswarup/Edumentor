import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, GraduationCap, Briefcase, Banknote, Lock, Edit3, X, 
  Plus, ShieldCheck, Wallet, CheckCircle2, Moon, Sun
} from 'lucide-react';

export default function TeacherOnboarding() {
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

  // --- RUPEE PRICING LOGIC --- //
  const [hourlyRate, setHourlyRate] = useState(1000);
  const commissionRate = 0.15;
  const commissionAmount = Math.round(hourlyRate * commissionRate);
  const earningsAmount = Math.round(hourlyRate - (hourlyRate * commissionRate));

  // --- SIDEBAR SCROLL SPY & CLICK LOGIC --- //
  const [activeSection, setActiveSection] = useState('personal');

  // 1. Handle Clicks (Smooth Scroll)
  const handleNavClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // 2. Handle Scrolling (Auto-update sidebar)
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['personal', 'expertise', 'experience', 'pricing'];
      let currentSection = 'personal'; // Default starting point

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the top of the section is within 250px of the top of the screen
          if (rect.top <= 250) {
            currentSection = sectionId;
          }
        }
      }

      // Special check: If scrolled to the absolute bottom, force the last item to be active
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        currentSection = 'pricing';
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Run once when the page loads to set the initial state
    handleScroll();

    // Cleanup the listener when we leave the page
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getNavClasses = (sectionId) => {
    return activeSection === sectionId
      ? "w-full flex items-center space-x-3 bg-blue-600 text-white px-5 py-3.5 rounded-xl font-medium shadow-sm transition-all duration-300"
      : "w-full flex items-center space-x-3 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 hover:shadow-sm px-5 py-3.5 rounded-xl font-medium transition-all duration-300";
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 font-sans text-gray-800 dark:text-gray-100 pb-20 transition-colors duration-300">
      
      {/* Navigation */}
      <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link to="/" className="text-blue-600 dark:text-blue-400 font-bold text-xl tracking-tight hover:text-blue-700 transition">EduMentor</Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 font-medium">
              <button onClick={toggleDarkMode} className="hover:text-blue-600 transition mr-2" aria-label="Toggle Dark Mode">
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white">Help Center</a>
            </div>

            {/* Progress Indicator */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Step 1 of 4: Profile</span>
              <div className="flex space-x-1">
                <div className="h-1.5 w-8 bg-blue-600 rounded-full"></div>
                <div className="h-1.5 w-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div className="h-1.5 w-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div className="h-1.5 w-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 transition-colors">Shape the Future of Learning</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-lg transition-colors">
            Create your professional tutor profile and start reaching students across India. 
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-[100px] space-y-2">
              <button onClick={() => handleNavClick('personal')} className={getNavClasses('personal')}><User className="w-5 h-5" /><span>Personal Details</span></button>
              <button onClick={() => handleNavClick('expertise')} className={getNavClasses('expertise')}><GraduationCap className="w-5 h-5" /><span>Expertise</span></button>
              <button onClick={() => handleNavClick('experience')} className={getNavClasses('experience')}><Briefcase className="w-5 h-5" /><span>Experience</span></button>
              <button onClick={() => handleNavClick('pricing')} className={getNavClasses('pricing')}><Banknote className="w-5 h-5" /><span>Pricing</span></button>
            </div>
          </div>

          <div className="flex-1 space-y-8">
            
            {/* Form Card 1: Personal Details */}
            <div id="personal" className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 scroll-mt-24 transition-colors duration-300">
              <div className="flex flex-col sm:flex-row gap-8">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="relative w-28 h-28 rounded-full overflow-hidden mb-3 group cursor-pointer shadow-sm border-4 border-white dark:border-gray-800">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Profile" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center"><Lock className="text-white w-6 h-6" /></div>
                    <div className="absolute bottom-0 right-0 bg-blue-600 text-white p-1.5 rounded-full border-2 border-white dark:border-gray-800 transform translate-x-2 -translate-y-2"><Edit3 className="w-3 h-3" /></div>
                  </div>
                  <button className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">Upload Photo</button>
                </div>

                <div className="flex-1 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label>
                      <input type="text" defaultValue="Dr. Anjali Sharma" className="w-full bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white font-medium outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email Address</label>
                      <input type="email" defaultValue="anjali.sharma@example.in" className="w-full bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white font-medium outline-none transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Professional Headline</label>
                    <input type="text" defaultValue="Verified CBSE Mathematics Tutor" className="w-full bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white font-medium outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Bio</label>
                    <textarea rows="4" placeholder="Tell students about your teaching philosophy..." className="w-full bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-3 text-gray-800 dark:text-white font-medium outline-none transition-colors resize-none"></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Card 2: Subjects of Expertise */}
            <div id="expertise" className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 scroll-mt-24 transition-colors duration-300">
              <div className="flex items-center space-x-2 mb-6">
                <GraduationCap className="text-blue-600 dark:text-blue-400 w-5 h-5" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Subjects of Expertise</h2>
              </div>
              
              <div className="flex flex-wrap gap-3 mb-8">
                <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 flex items-center px-4 py-2 rounded-xl font-medium text-sm border border-transparent dark:border-purple-800">
                  Class 12 Maths <X className="w-3 h-3 ml-2 cursor-pointer hover:text-purple-900 dark:hover:text-purple-100" />
                </div>
                <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 flex items-center px-4 py-2 rounded-xl font-medium text-sm border border-transparent dark:border-purple-800">
                  JEE Mains <X className="w-3 h-3 ml-2 cursor-pointer hover:text-purple-900 dark:hover:text-purple-100" />
                </div>
                <button className="border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 flex items-center px-4 py-2 rounded-xl font-medium text-sm hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                  <Plus className="w-4 h-4 mr-1" /> Add Subject
                </button>
              </div>

              <div className="bg-slate-50 dark:bg-gray-900 rounded-xl p-5 border border-transparent dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-3">Suggested based on Indian Curriculum:</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer hover:border-blue-400 transition-colors">CBSE Science</span>
                  <span className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer hover:border-blue-400 transition-colors">NEET Biology</span>
                  <span className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer hover:border-blue-400 transition-colors">ICSE Board</span>
                </div>
              </div>
            </div>

            {/* Form Card 3: Experience */}
            <div id="experience" className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 scroll-mt-24 transition-colors duration-300">
              <div className="flex items-center space-x-2 mb-6">
                <Briefcase className="text-blue-600 dark:text-blue-400 w-5 h-5" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Teaching Experience</h2>
              </div>
              
              <div className="relative pl-6 border-l-2 border-blue-100 dark:border-blue-900/50 mb-6">
                <div className="absolute top-3 -left-[9px] w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-800 shadow-sm"></div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Senior Mathematics Teacher" className="w-full bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white font-medium outline-none transition-colors" />
                    <input type="text" placeholder="Institution (e.g. Delhi Public School)" className="w-full bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white font-medium outline-none transition-colors" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Start Year" className="w-full bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white font-medium outline-none transition-colors" />
                    <input type="text" placeholder="End Year (or Present)" className="w-full bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white font-medium outline-none transition-colors" />
                  </div>
                  <textarea rows="3" placeholder="Briefly describe your impact..." className="w-full bg-slate-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-3 text-gray-800 dark:text-white font-medium outline-none transition-colors resize-none"></textarea>
                </div>
              </div>
              <button className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 rounded-xl font-medium hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                + Add Experience Item
              </button>
            </div>

            {/* Form Card 4: Pricing Setup */}
            <div id="pricing" className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 scroll-mt-24 transition-colors duration-300">
              <div className="flex items-center space-x-2 mb-6">
                <Banknote className="text-blue-600 dark:text-blue-400 w-5 h-5" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Pricing Setup</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Set your hourly rate</label>
                  <div className="flex items-end mb-4">
                    <span className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 mr-2">₹</span>
                    <input 
                      type="number" 
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(e.target.value)}
                      className="bg-transparent border-none text-5xl font-extrabold text-blue-600 dark:text-blue-400 p-0 focus:ring-0 w-32 outline-none" 
                    />
                    <span className="text-xl font-bold text-gray-500 dark:text-gray-400 ml-1 mb-1">/hr</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Tutors in India usually charge between ₹500 - ₹1500/hr.</p>
                </div>

                <div className="space-y-4">
                  <div className="border border-gray-100 dark:border-gray-700 rounded-2xl p-4 flex justify-between items-center bg-white dark:bg-gray-800 shadow-sm transition-colors">
                    <div className="flex items-center">
                      <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-3" />
                      <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">EduMentor Commission</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Industry leading 15% flat fee</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-gray-500 dark:text-gray-400">-₹{commissionAmount}</span>
                  </div>

                  <div className="border border-purple-100 dark:border-purple-900/30 bg-purple-50 dark:bg-purple-900/20 rounded-2xl p-4 flex justify-between items-center transition-colors">
                    <div className="flex items-center">
                      <Wallet className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-3" />
                      <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">You'll Earn</p>
                        <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">Per hour of teaching</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-purple-700 dark:text-purple-300">₹{earningsAmount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium md:max-w-md">
                By clicking "Start Teaching", you agree to our Tutor Terms of Service. Your profile will be verified within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                <button className="w-full sm:w-auto px-6 py-3 bg-blue-50 dark:bg-gray-800 text-blue-700 dark:text-blue-400 font-bold rounded-xl hover:bg-blue-100 dark:hover:bg-gray-700 transition">
                  Save as Draft
                </button>
                <button className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-md">
                  Start Teaching
                </button>
              </div>
            </div>
            
            <div className="flex justify-end mt-4 pb-10">
               <div className="inline-flex items-center space-x-2 bg-gray-900 dark:bg-gray-800 text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-lg border border-transparent dark:border-gray-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                  <span>Changes auto-saved</span>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}