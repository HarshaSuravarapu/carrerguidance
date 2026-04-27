/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Compass, 
  Map, 
  Briefcase, 
  Award, 
  Lightbulb, 
  Search, 
  ChevronRight, 
  GraduationCap, 
  BookOpen, 
  Target, 
  ArrowRight,
  Calculator,
  Stethoscope,
  TrendingUp,
  Settings,
  Wrench,
  Shield,
  Menu,
  X,
  User,
  Lock,
  Sparkles,
  BrainCircuit,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CAREER_OPTIONS, GOVT_JOBS, SKILL_PROGRAMS } from './constants';
import { CareerOption, Section } from './types';
import { GoogleGenAI } from "@google/genai";

const IconMap: Record<string, React.ElementType> = {
  Calculator,
  Stethoscope,
  TrendingUp,
  Settings,
  Wrench,
  Shield
};

import { io, Socket } from 'socket.io-client';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('explorer');
  const [selectedCareer, setSelectedCareer] = useState<CareerOption | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // Jobs State
  const [jobs, setJobs] = useState<any[]>([]);
  const [isJobsLoading, setIsJobsLoading] = useState(true);
  const [showAddJob, setShowAddJob] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', eligibility: '', dept: '', salary: '' });
  
  // Chat State
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<{user: string, text: string}[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [showChat, setShowChat] = useState(false);
  
  // Admin State
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loginName, setLoginName] = useState('');
  
  // Skills State
  const [userSkills, setUserSkills] = useState('');
  const [skillAdvice, setSkillAdvice] = useState<{pathway: string[], category: string} | null>(null);
  const [isSkillLoading, setIsSkillLoading] = useState(false);

  // AI Recommendation State
  const [interests, setInterests] = useState('');
  const [aiRec, setAiRec] = useState<{jobs: string[], pathway: string[], explanation: string} | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Fetch Jobs
  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs');
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error("Failed to fetch jobs", err);
    } finally {
      setIsJobsLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    
    // Initialize Socket
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('receive_message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const handleAddJob = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newJob)
      });
      if (res.ok) {
        fetchJobs();
        setShowAddJob(false);
        setNewJob({ title: '', eligibility: '', dept: '', salary: '' });
      }
    } catch (err) {
      console.error("Failed to add job", err);
    }
  };

  const sendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !socket) return;
    const msg = { user: isAdmin ? 'Admin (Harsha)' : 'Student', text: chatInput };
    socket.emit('send_message', msg);
    setChatInput('');
  };

  const filteredCareers = useMemo(() => {
    return CAREER_OPTIONS.filter(career => 
      career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      career.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginName.toLowerCase() === 'harsha') {
      setIsAdmin(true);
      setShowLogin(false);
      setLoginName('');
    } else {
      alert('Invalid Admin Name. Access Denied.');
    }
  };

  const getSkillAdvice = async () => {
    if (!userSkills.trim()) return;
    setIsSkillLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Based on these skills: "${userSkills}", suggest a study pathway (list of steps) and a job category for a student after 10th class in India. Return JSON format: { "pathway": ["step1", "step2", ...], "category": "category name" }`,
        config: { responseMimeType: "application/json" }
      });
      const result = JSON.parse(response.text || '{}');
      setSkillAdvice(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSkillLoading(false);
    }
  };

  const getAiRecommendation = async () => {
    if (!interests.trim()) return;
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `A student after 10th class in India is interested in: "${interests}". Recommend 3 specific jobs, a study pathway (list of steps), and a brief explanation. Return JSON format: { "jobs": ["job1", "job2", "job3"], "pathway": ["step1", "step2", ...], "explanation": "..." }`,
        config: { responseMimeType: "application/json" }
      });
      const result = JSON.parse(response.text || '{}');
      setAiRec(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAiLoading(false);
    }
  };

  const renderExplorer = () => (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#003366]">Career Explorer</h2>
          <p className="text-gray-600">Discover paths available after your 10th standard.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search courses..." 
            className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008080] w-full md:w-64"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map((career) => {
          const Icon = IconMap[career.icon] || GraduationCap;
          return (
            <motion.div
              key={career.id}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
              onClick={() => {
                setSelectedCareer(career);
                setActiveSection('pathway');
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-[#e6f4ea] rounded-lg text-[#1e7e34]">
                  <Icon size={24} />
                </div>
                <span className="text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-600 rounded uppercase tracking-wider">
                  {career.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#003366] mb-2 group-hover:text-[#008080] transition-colors">{career.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-2 mb-4">{career.description}</p>
              <div className="flex items-center text-[#008080] text-sm font-medium">
                View Pathway <ChevronRight size={16} className="ml-1" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );

  const renderPathway = () => {
    if (!selectedCareer) {
      return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <div className="p-4 bg-gray-100 rounded-full mb-4">
            <Map size={48} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-[#003366]">Select a Career Path</h3>
          <p className="text-gray-600 max-w-md mt-2">Choose a course from the explorer to see its detailed visualization and future opportunities.</p>
          <button 
            onClick={() => setActiveSection('explorer')}
            className="mt-6 px-6 py-2 bg-[#003366] text-white rounded-lg hover:bg-[#004080] transition-colors"
          >
            Go to Explorer
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveSection('explorer')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-600" />
          </button>
          <h2 className="text-2xl font-bold text-[#003366]">{selectedCareer.title} Pathway</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Flow Diagram */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-[#003366] mb-8 flex items-center">
                <Target className="mr-2 text-[#008080]" size={20} />
                Career Roadmap
              </h3>
              <div className="relative">
                {selectedCareer.pathway.map((step, index) => (
                  <div key={index} className="flex items-start mb-8 last:mb-0">
                    <div className="flex flex-col items-center mr-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${index === 0 ? 'bg-[#008080]' : 'bg-[#003366]'}`}>
                        {index + 1}
                      </div>
                      {index !== selectedCareer.pathway.length - 1 && (
                        <div className="w-0.5 h-12 bg-gray-200 my-1"></div>
                      )}
                    </div>
                    <div className="pt-1">
                      <p className={`font-semibold ${index === 0 ? 'text-[#008080]' : 'text-[#003366]'}`}>{step}</p>
                      {index === 0 && <span className="text-xs text-gray-500">Current Stage</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h4 className="font-bold text-[#003366] mb-4 flex items-center">
                  <BookOpen className="mr-2 text-[#008080]" size={18} />
                  Future Study Options
                </h4>
                <ul className="space-y-2">
                  {selectedCareer.futureStudies.map((study, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-[#008080] rounded-full mr-2"></div>
                      {study}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h4 className="font-bold text-[#003366] mb-4 flex items-center">
                  <Briefcase className="mr-2 text-[#008080]" size={18} />
                  Potential Job Roles
                </h4>
                <ul className="space-y-2">
                  {selectedCareer.jobs.map((job, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-[#1e7e34] rounded-full mr-2"></div>
                      {job}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#003366] text-white p-6 rounded-2xl shadow-lg">
              <h4 className="font-bold mb-4 flex items-center">
                <Award className="mr-2 text-[#008080]" size={18} />
                Required Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedCareer.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs text-white/60 mb-2 uppercase tracking-widest">Duration</p>
                <p className="text-xl font-bold">{selectedCareer.duration}</p>
              </div>
            </div>

            <div className="bg-[#e6f4ea] p-6 rounded-2xl border border-[#1e7e34]/10">
              <h4 className="font-bold text-[#1e7e34] mb-2">Expert Advice</h4>
              <p className="text-sm text-[#1e7e34]/80 leading-relaxed">
                This path is excellent for students who enjoy {selectedCareer.skills[0].toLowerCase()}. 
                Focus on building a strong foundation in your 11th and 12th standard to clear competitive entrance exams.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderGovtJobs = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#003366]">Government Job Opportunities</h2>
          <p className="text-gray-600">Direct recruitment options for 10th pass students in various departments.</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setShowAddJob(true)}
            className="px-4 py-2 bg-[#008080] text-white rounded-lg text-sm font-bold hover:bg-[#006666] transition-colors"
          >
            + Add Job (Admin)
          </button>
        )}
      </div>
      
      {isJobsLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="animate-spin text-[#008080]" size={32} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <h3 className="font-bold text-[#003366]">{job.title}</h3>
                <p className="text-sm text-gray-500">{job.dept} • {job.eligibility}</p>
                {job.salary && <p className="text-xs text-[#1e7e34] font-semibold mt-1">Salary: {job.salary}</p>}
              </div>
              <button className="p-2 bg-gray-50 text-[#008080] rounded-lg hover:bg-[#008080] hover:text-white transition-all">
                <ArrowRight size={20} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderSkills = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#003366]">Skill-Based Advice</h2>
        <p className="text-gray-600">Enter your current skills to get tailored study pathways and job categories.</p>
      </div>
      
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <label className="block text-sm font-bold text-[#003366] mb-2">Mention your skills (e.g., Drawing, Logic, Repairing, Speaking)</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Enter skills..." 
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008080]"
            value={userSkills}
            onChange={(e) => setUserSkills(e.target.value)}
          />
          <button 
            onClick={getSkillAdvice}
            disabled={isSkillLoading}
            className="px-6 py-2 bg-[#003366] text-white rounded-lg font-bold hover:bg-[#004080] disabled:opacity-50 flex items-center gap-2"
          >
            {isSkillLoading ? <Loader2 size={18} className="animate-spin" /> : <BrainCircuit size={18} />}
            Get Advice
          </button>
        </div>
      </div>

      {skillAdvice && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-[#e6f4ea] p-6 rounded-2xl border border-[#1e7e34]/10">
            <h3 className="font-bold text-[#1e7e34] mb-4 flex items-center gap-2">
              <Map size={20} /> Recommended Study Pathway
            </h3>
            <div className="space-y-3">
              {skillAdvice.pathway.map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#1e7e34] text-white rounded-full flex items-center justify-center text-xs font-bold">{i+1}</div>
                  <p className="text-sm text-gray-700">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#003366] text-white p-6 rounded-2xl">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Briefcase size={20} /> Job Category
            </h3>
            <p className="text-2xl font-bold text-[#008080]">{skillAdvice.category}</p>
            <p className="text-sm text-white/70 mt-4 leading-relaxed">
              Based on your skills, you are well-suited for roles in this category. Focus on the recommended pathway to reach professional proficiency.
            </p>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        {SKILL_PROGRAMS.map((prog, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm border-t-4 border-t-[#008080]">
            <h3 className="font-bold text-[#003366] mb-2">{prog.title}</h3>
            <p className="text-sm text-gray-600 mb-4">Focus: {prog.focus}</p>
            <button className="text-sm font-semibold text-[#008080] flex items-center">
              Learn More <ChevronRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRecommendations = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#003366]">AI Career Recommendations</h2>
        <p className="text-gray-600">Tell us what subjects you enjoy, and we'll suggest the best jobs and pathways.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <label className="block text-sm font-bold text-[#003366] mb-2">What subjects are you interested in? (e.g., Science, History, Art, Computers)</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Enter subjects..." 
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008080]"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
          />
          <button 
            onClick={getAiRecommendation}
            disabled={isAiLoading}
            className="px-6 py-2 bg-[#008080] text-white rounded-lg font-bold hover:bg-[#006666] disabled:opacity-50 flex items-center gap-2"
          >
            {isAiLoading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
            Get AI Recs
          </button>
        </div>
      </div>

      {aiRec && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {aiRec.jobs.map((job, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-[#008080]/20 shadow-sm flex items-center gap-3">
                <div className="p-2 bg-[#e6f4ea] text-[#1e7e34] rounded-lg">
                  <Briefcase size={20} />
                </div>
                <p className="font-bold text-[#003366] text-sm">{job}</p>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-[#003366] mb-6 flex items-center gap-2">
              <Target size={20} className="text-[#008080]" /> Recommended Study Pathway
            </h3>
            <div className="relative">
              {aiRec.pathway.map((step, i) => (
                <div key={i} className="flex items-start mb-6 last:mb-0">
                  <div className="flex flex-col items-center mr-4">
                    <div className="w-6 h-6 bg-[#008080] text-white rounded-full flex items-center justify-center text-xs font-bold">{i+1}</div>
                    {i !== aiRec.pathway.length - 1 && <div className="w-0.5 h-8 bg-gray-200 my-1"></div>}
                  </div>
                  <p className="text-sm text-gray-700 font-medium pt-0.5">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-600 italic leading-relaxed">"{aiRec.explanation}"</p>
            </div>
          </div>
        </motion.div>
      )}

      {!aiRec && !isAiLoading && (
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-[#e6f4ea] text-[#1e7e34] rounded-full flex items-center justify-center mx-auto mb-4">
            <Lightbulb size={32} />
          </div>
          <h3 className="text-xl font-bold text-[#003366] mb-2">Discover Your Future</h3>
          <p className="text-gray-600">Enter your favorite subjects above to see how they can turn into a rewarding career path.</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex font-sans text-gray-900">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-[#003366] text-white transition-all duration-300 flex flex-col fixed h-full z-50`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#008080] rounded-lg flex items-center justify-center flex-shrink-0">
            <GraduationCap className="text-white" size={24} />
          </div>
          {isSidebarOpen && <h1 className="font-bold text-xl tracking-tight">Next Step</h1>}
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Explorer" 
            active={activeSection === 'explorer'} 
            onClick={() => setActiveSection('explorer')}
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            icon={<Map size={20} />} 
            label="Pathways" 
            active={activeSection === 'pathway'} 
            onClick={() => setActiveSection('pathway')}
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            icon={<Briefcase size={20} />} 
            label="Govt Jobs" 
            active={activeSection === 'government'} 
            onClick={() => setActiveSection('government')}
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            icon={<Award size={20} />} 
            label="Skills" 
            active={activeSection === 'skills'} 
            onClick={() => setActiveSection('skills')}
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            icon={<Lightbulb size={20} />} 
            label="AI Recs" 
            active={activeSection === 'recommendations'} 
            onClick={() => setActiveSection('recommendations')}
            collapsed={!isSidebarOpen}
          />
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          {!isAdmin ? (
            <button 
              onClick={() => setShowLogin(true)}
              className="w-full p-2 hover:bg-white/5 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <Lock size={16} /> {isSidebarOpen && "Admin Login"}
            </button>
          ) : (
            <div className="px-4 py-2 bg-[#1e7e34] rounded-lg text-xs font-bold text-center">
              {isSidebarOpen ? "Admin: Harsha" : "H"}
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full p-2 hover:bg-white/5 rounded-lg transition-colors flex items-center justify-center"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Top Header */}
        <header className="bg-white border-bottom border-gray-100 py-4 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Compass size={16} />
            <span>Dashboard</span>
            <ChevronRight size={14} />
            <span className="text-[#003366] font-medium capitalize">{activeSection}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full border border-gray-100">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-gray-600">Live Guidance Available</span>
            </div>
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-[#003366] cursor-pointer hover:bg-gray-200 transition-colors">
              <User size={20} />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeSection === 'explorer' && renderExplorer()}
              {activeSection === 'pathway' && renderPathway()}
              {activeSection === 'government' && renderGovtJobs()}
              {activeSection === 'skills' && renderSkills()}
              {activeSection === 'recommendations' && renderRecommendations()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Chat Toggle Button */}
      <button 
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#008080] text-white rounded-full shadow-2xl flex items-center justify-center z-[60] hover:scale-110 transition-transform"
      >
        {showChat ? <X size={24} /> : <Compass size={24} className="animate-pulse" />}
      </button>

      {/* Live Guidance Chat */}
      <AnimatePresence>
        {showChat && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-2xl shadow-2xl z-[60] flex flex-col overflow-hidden border border-gray-100"
          >
            <div className="bg-[#003366] p-4 text-white flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <h3 className="font-bold text-sm">Live Career Guidance</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.length === 0 && (
                <p className="text-xs text-gray-400 text-center mt-10 italic">Start a conversation with our guidance experts...</p>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.user.includes('Admin') ? 'items-end' : 'items-start'}`}>
                  <span className="text-[10px] text-gray-400 mb-1">{msg.user}</span>
                  <div className={`px-3 py-2 rounded-2xl text-sm max-w-[80%] ${msg.user.includes('Admin') ? 'bg-[#003366] text-white rounded-tr-none' : 'bg-white border border-gray-200 text-gray-700 rounded-tl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={sendChatMessage} className="p-3 border-t border-gray-100 flex gap-2">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="flex-1 px-3 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#008080]"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button type="submit" className="p-2 bg-[#008080] text-white rounded-lg">
                <ArrowRight size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Job Modal */}
      <AnimatePresence>
        {showAddJob && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#003366]">Add New Job</h2>
                <button onClick={() => setShowAddJob(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleAddJob} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Job Title</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    value={newJob.title}
                    onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Department</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                      value={newJob.dept}
                      onChange={(e) => setNewJob({...newJob, dept: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Eligibility</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                      value={newJob.eligibility}
                      onChange={(e) => setNewJob({...newJob, eligibility: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Salary Range</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    value={newJob.salary}
                    onChange={(e) => setNewJob({...newJob, salary: e.target.value})}
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full py-3 bg-[#008080] text-white rounded-lg font-bold hover:bg-[#006666] transition-all"
                >
                  Post Job
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#003366]">Admin Login</h2>
                <button onClick={() => setShowLogin(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Admin Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter admin name..." 
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full py-3 bg-[#003366] text-white rounded-lg font-bold hover:bg-[#004080] transition-all"
                >
                  Login
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick, collapsed }: { 
  icon: React.ReactNode, 
  label: string, 
  active: boolean, 
  onClick: () => void,
  collapsed: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
        active 
          ? 'bg-[#008080] text-white shadow-lg shadow-[#008080]/20' 
          : 'text-white/70 hover:bg-white/5 hover:text-white'
      }`}
    >
      <div className="flex-shrink-0">{icon}</div>
      {!collapsed && <span className="font-medium text-sm">{label}</span>}
    </button>
  );
}
