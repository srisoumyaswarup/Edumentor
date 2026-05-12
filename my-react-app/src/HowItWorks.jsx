import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, MonitorPlay, Calendar, UserPlus, 
  CheckCircle, Star, Moon, Sun, BookOpen, 
  Wallet, ShieldCheck, Video, ArrowRight
} from 'lucide-react';

export default function HowItWorks() {
  // --- DARK MODE LOGIC --- //
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('students'); // 'students' or 'tutors'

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

  // --- CONTENT DATA --- //
  const studentSteps = [
    {
      icon: <Search className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "1. Find Your Perfect Match",
      desc: "Use our advanced filters to search by subject, price, availability, and learning mode. Watch tutor intro videos and read verified reviews from other students."
    },
    {
      icon: <Calendar className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "2. Book a Trial Lesson",
      desc: "Found someone great? Pick a time that works for you and book a discounted trial lesson to see if their teaching style matches your learning needs."
    },
    {
      icon: <Video className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "3. Learn 1-on-1 in our Virtual Classroom",
      desc: "Connect via our built-in video platform featuring a collaborative whiteboard, screen sharing, and interactive code editors to maximize your session."
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "4. Reach Your Goals",
      desc: "Track your progress, schedule recurring weekly lessons, and watch your grades and confidence soar. Pay securely only after your lesson is completed."
    }
  ];

  const tutorSteps = [
    {
      icon: <UserPlus className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      title: "1. Create Your Free Profile",
      desc: "Highlight your qualifications, teaching experience, and upload a short introductory video. Our team will verify your credentials within 24 hours."
    },
    {
      icon: <Wallet className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      title: "2. Set Your Own Rates & Rules",
      desc: "You are the boss. Set your own hourly rate, manage your calendar availability, and choose which subjects and age groups you want to teach."
    },
    {
      icon: <BookOpen className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      title: "3. Connect with Students Worldwide",
      desc: "We handle the marketing. Students will find your profile and send booking requests. Accept the ones that fit your schedule."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      title: "4. Teach & Get Paid Securely",
      desc: "Conduct lessons through our platform. We guarantee payment for every completed lesson and handle all the invoicing and secure transfers."
    }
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
              <Link to="/how-it-works" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 font-medium pb-1 transition">How it Works</Link>
              <Link to="/become-a-tutor" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium pb-1 transition">Become a Tutor</Link>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium pb-1 transition">Resources</a>
            </div>
            <div className="flex items-center space-x-6">
              <button 
                onClick={toggleDarkMode} 
                className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <a href="#" className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 transition">Log In</a>
              <a href="#" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition duration-200">Sign Up</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <div className="pt-20 pb-12 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white transition-colors">
          Simple, Secure, and Built for Learning.
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 transition-colors">
          Whether you want to learn a new skill or share your expertise with the world, EduMentor makes the process seamless from start to finish.
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="flex justify-center mb-16 px-4">
        <div className="bg-slate-100 dark:bg-gray-800 p-1.5 rounded-2xl flex space-x-2 transition-colors duration-300">
          <button 
            onClick={() => setActiveTab('students')}
            className={`px-8 py-3 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 ${
              activeTab === 'students' 
                ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm' 
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            I want to learn (Students)
          </button>
          <button 
            onClick={() => setActiveTab('tutors')}
            className={`px-8 py-3 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 ${
              activeTab === 'tutors' 
                ? 'bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-sm' 
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            I want to teach (Tutors)
          </button>
        </div>
      </div>

      {/* Steps Content Layout */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Background connector line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-100 dark:bg-gray-800 transform -translate-x-1/2 transition-colors"></div>

        <div className="space-y-16 md:space-y-24">
          {(activeTab === 'students' ? studentSteps : tutorSteps).map((step, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
              
              {/* Text Side */}
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 text-left'}`}>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 transition-colors">{step.title}</h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 transition-colors leading-relaxed">{step.desc}</p>
              </div>

              {/* Center Icon */}
              <div className="hidden md:flex relative z-10 w-16 h-16 bg-white dark:bg-gray-900 border-4 border-slate-50 dark:border-gray-800 rounded-full items-center justify-center shadow-lg transition-colors duration-300">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${activeTab === 'students' ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-purple-50 dark:bg-purple-900/20'}`}>
                  {step.icon}
                </div>
              </div>

              {/* Image Side (Decorative Box) */}
              <div className={`w-full md:w-1/2 mt-8 md:mt-0 ${index % 2 === 0 ? 'md:pl-16' : 'md:pr-16'}`}>
                <div className={`aspect-video rounded-3xl p-8 flex items-center justify-center border transition-colors duration-300 ${
                  activeTab === 'students' 
                    ? 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30' 
                    : 'bg-purple-50/50 dark:bg-purple-900/10 border-purple-100 dark:border-purple-900/30'
                }`}>
                  <div className="text-center">
                    {step.icon}
                    <div className="mt-4 w-32 h-3 bg-white dark:bg-gray-800 rounded-full mx-auto opacity-70"></div>
                    <div className="mt-2 w-24 h-2 bg-white dark:bg-gray-800 rounded-full mx-auto opacity-50"></div>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 mt-32">
        <div className={`rounded-3xl p-12 text-center transition-colors duration-300 ${
          activeTab === 'students' 
            ? 'bg-blue-600 dark:bg-blue-700 text-white' 
            : 'bg-purple-600 dark:bg-purple-700 text-white'
        }`}>
          <h2 className="text-3xl font-extrabold mb-4">Ready to get started?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            {activeTab === 'students' 
              ? "Join thousands of students achieving their goals every day. Your first lesson is risk-free." 
              : "Turn your knowledge into income. Apply today and start meeting amazing students from around the globe."}
          </p>
          {activeTab === 'students' ? (
            <Link to="/tutors" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition shadow-lg inline-flex items-center">
              Find a Tutor <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          ) : (
            <Link to="/become-a-tutor" className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition shadow-lg inline-flex items-center">
              Create Tutor Profile <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          )}
        </div>
      </div>

    </div>
  );
}