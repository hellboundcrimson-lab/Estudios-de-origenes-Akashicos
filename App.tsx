
import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Search, 
  Library, 
  History, 
  User, 
  Calendar, 
  MapPin, 
  Clock, 
  Stars, 
  Globe, 
  Compass,
  ChevronRight,
  Info,
  Layers,
  Zap,
  Moon,
  Sun,
  Filter,
  BookOpen,
  Award,
  Crown,
  Anchor,
  Telescope,
  Dna,
  Terminal,
  Cpu,
  Database
} from 'lucide-react';
import { AppSection, BirthData, AkashicAnalysis, FamousPerson } from './types';
import { FAMOUS_FIGURES } from './constants';
import { getAkashicAnalysis } from './services/geminiService';
import HeliocentricChart from './components/HeliocentricChart';
import SoulRaysChart from './components/SoulRaysChart';

// --- Sub-components ---

const SidebarItem: React.FC<{ 
  icon: React.ElementType, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}> = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
      active ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 shadow-[0_0_15px_rgba(79,70,229,0.2)]' : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

const Navbar = ({ activeSection, setSection }: { activeSection: AppSection, setSection: (s: AppSection) => void }) => (
  <div className="w-64 h-screen fixed left-0 top-0 border-r border-indigo-900/30 bg-black/40 backdrop-blur-xl flex flex-col p-6 z-50">
    <div className="flex items-center gap-3 mb-10">
      <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/50">
        <Sparkles className="text-white" size={24} />
      </div>
      <h1 className="text-xl font-bold cinzel text-white leading-tight">Akashic<br/>Explorer</h1>
    </div>

    <nav className="flex-1 space-y-2">
      <SidebarItem icon={Globe} label="Home" active={activeSection === AppSection.Home} onClick={() => setSection(AppSection.Home)} />
      <SidebarItem icon={Search} label="Soul Study" active={activeSection === AppSection.Explorer} onClick={() => setSection(AppSection.Explorer)} />
      <SidebarItem icon={History} label="Famous Souls" active={activeSection === AppSection.FamousGallery} onClick={() => setSection(AppSection.FamousGallery)} />
      <SidebarItem icon={Library} label="Akashic Library" active={activeSection === AppSection.Library} onClick={() => setSection(AppSection.Library)} />
    </nav>

    <div className="pt-6 border-t border-indigo-900/30">
      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-4">Chronos v4.5</p>
      <div className="bg-indigo-950/40 p-3 rounded-lg border border-indigo-500/20">
        <p className="text-xs text-indigo-200/70 italic">"Talent Scans & Stellar Lineage."</p>
      </div>
    </div>
  </div>
);

const HomePage = () => (
  <div className="max-w-4xl mx-auto py-12 px-6">
    <div className="relative mb-16 text-center">
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] -z-10"></div>
      <h2 className="text-5xl font-bold mb-6 cinzel bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
        Heliocentric Talent Scanner
      </h2>
      <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
        Decode the specific talents encoded within your five bodies. Map your starseed lineage through advanced heliocentric ray analysis.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-gray-900/40 p-8 rounded-2xl border border-white/5 backdrop-blur-sm hover:border-indigo-500/30 transition-all">
        <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6">
          <Layers className="text-indigo-400" />
        </div>
        <h3 className="text-xl font-bold mb-4 cinzel text-white">Five Body Talents</h3>
        <p className="text-gray-400 leading-relaxed">
          Detailed breakdown of your Soul, Mental, Astral, Physical, and Personality talents connected to primordial lineages.
        </p>
      </div>

      <div className="bg-gray-900/40 p-8 rounded-2xl border border-white/5 backdrop-blur-sm hover:border-indigo-500/30 transition-all">
        <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
          <Stars className="text-purple-400" />
        </div>
        <h3 className="text-xl font-bold mb-4 cinzel text-white">Lineage Retrieval</h3>
        <p className="text-gray-400 leading-relaxed">
          Deep heliocentric scanning for Starseed origins and ancient civilization memories stored in the auric field.
        </p>
      </div>
    </div>
  </div>
);

const ExplorerPage = () => {
  const [form, setForm] = useState<BirthData>({ name: '', date: '', time: '', location: '' });
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AkashicAnalysis | null>(null);
  const [studyTab, setStudyTab] = useState<'soul' | 'karma' | 'rays' | 'ancient' | 'code'>('rays');

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.date) return;
    setLoading(true);
    try {
      const res = await getAkashicAnalysis(form);
      setAnalysis(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold cinzel text-white mb-2">Akashic Study Portal</h2>
          <p className="text-gray-400 italic">Body-Ray Analysis & Starseed Connection Maps.</p>
        </div>
        {analysis && (
          <div className="flex bg-gray-900/80 p-1 rounded-xl border border-indigo-500/30 overflow-x-auto max-w-full no-scrollbar">
            <button 
              onClick={() => setStudyTab('rays')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${studyTab === 'rays' ? 'bg-pink-600 text-white' : 'text-gray-500 hover:text-white'}`}
            >
              <Zap size={14} /> Talent Matrix
            </button>
            <button 
              onClick={() => setStudyTab('soul')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${studyTab === 'soul' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-white'}`}
            >
              <Sun size={14} /> Heliocentric
            </button>
            <button 
              onClick={() => setStudyTab('code')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${studyTab === 'code' ? 'bg-cyan-600 text-white' : 'text-gray-500 hover:text-white'}`}
            >
              <Terminal size={14} /> Stellar Code
            </button>
            <button 
              onClick={() => setStudyTab('ancient')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${studyTab === 'ancient' ? 'bg-amber-600 text-white' : 'text-gray-500 hover:text-white'}`}
            >
              <Anchor size={14} /> Ancient Lands
            </button>
            <button 
              onClick={() => setStudyTab('karma')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${studyTab === 'karma' ? 'bg-purple-600 text-white' : 'text-gray-500 hover:text-white'}`}
            >
              <Moon size={14} /> Karma
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <form onSubmit={handleAnalyze} className="bg-gray-900/60 p-6 rounded-2xl border border-indigo-900/30 sticky top-24 shadow-2xl">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">Vibration/Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input 
                    type="text" 
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    placeholder="Candidate Name"
                    className="w-full bg-black/40 border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-white focus:border-indigo-500 transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">Temporal Alignment</label>
                <div className="grid grid-cols-1 gap-4">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input 
                      type="date" 
                      value={form.date}
                      onChange={e => setForm({...form, date: e.target.value})}
                      className="w-full bg-black/40 border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-white focus:border-indigo-500 transition-all outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input 
                        type="time" 
                        value={form.time}
                        onChange={e => setForm({...form, time: e.target.value})}
                        className="w-full bg-black/40 border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-white focus:border-indigo-500 transition-all outline-none"
                      />
                    </div>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input 
                        type="text" 
                        value={form.location}
                        onChange={e => setForm({...form, location: e.target.value})}
                        placeholder="Location"
                        className="w-full bg-black/40 border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-white focus:border-indigo-500 transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button 
              disabled={loading}
              className={`w-full mt-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                loading ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Opening Talent Matrix...
                </>
              ) : (
                <>
                  <Dna size={18} />
                  Execute Soul Scan
                </>
              )}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          {!analysis && !loading && (
            <div className="h-full min-h-[500px] border-2 border-dashed border-gray-800 rounded-2xl flex flex-col items-center justify-center text-center p-12 bg-black/20">
              <Layers className="text-gray-800 mb-6" size={64} />
              <h3 className="text-2xl font-bold text-gray-600 cinzel tracking-widest uppercase">Scanner Offline</h3>
              <p className="text-gray-600 mt-2 max-w-sm">
                Enter birth data to scan the five bodies and retrieve your primordial talent signatures.
              </p>
            </div>
          )}

          {loading && (
            <div className="space-y-8 animate-pulse">
              <div className="h-64 bg-gray-900/50 rounded-2xl border border-indigo-900/20"></div>
              <div className="h-96 bg-gray-900/50 rounded-2xl border border-purple-900/20"></div>
            </div>
          )}

          {analysis && !loading && (
            <div className="space-y-8 pb-20">
              
              {/* TAB: RAYS (Talent Matrix) */}
              {studyTab === 'rays' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <SoulRaysChart rays={analysis.soulRays} />
                  
                  <div className="mt-8 bg-indigo-950/20 border border-indigo-500/20 p-8 rounded-2xl shadow-xl">
                    <h4 className="text-lg font-bold cinzel text-white mb-4 flex items-center gap-2">
                      <Sparkles size={20} className="text-indigo-400" />
                      Synthesized Talent Summary
                    </h4>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      Your unique combination of body rays indicates a master soul path characterized by 
                      <span className="text-indigo-300 font-bold mx-1">{analysis.soulRays.find(r => r.type === 'Soul')?.talentSignature}</span> 
                      working through a 
                      <span className="text-indigo-300 font-bold mx-1">{analysis.soulRays.find(r => r.type === 'Mental')?.talentSignature}</span> 
                      mental framework. Your astral lineage from 
                      <span className="text-pink-300 font-bold mx-1">{analysis.soulRays.find(r => r.type === 'Astral')?.lineageInfluence}</span> 
                      provides the emotional depth for your mission.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB: STELLAR CODE */}
              {studyTab === 'code' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                  <div className="bg-cyan-950/20 border border-cyan-500/30 p-8 rounded-2xl shadow-xl">
                    <div className="flex items-center gap-3 mb-6">
                      <Terminal className="text-cyan-400" />
                      <h4 className="text-2xl font-bold cinzel text-white">Logic Architecture</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {analysis.programmingTalents.map((t, idx) => (
                        <div key={idx} className="bg-black/40 border border-cyan-900/50 p-6 rounded-xl hover:border-cyan-400/50 transition-all group">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h5 className="text-cyan-300 font-bold uppercase text-xs tracking-widest">{t.aspect}</h5>
                              <span className="text-[10px] text-gray-500 font-mono">CODE_KEY: {t.asteroid}</span>
                            </div>
                            <Cpu size={20} className="text-cyan-500 group-hover:rotate-12 transition-transform" />
                          </div>
                          <p className="text-gray-300 text-sm leading-relaxed mb-4">{t.description}</p>
                          <div className="bg-cyan-950/40 p-3 rounded border border-cyan-500/10 font-mono text-[10px] text-cyan-400 break-all">
                            {t.soulCode}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STUDY TAB: SOUL */}
              {studyTab === 'soul' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <HeliocentricChart earthSign={analysis.akashicOrigin.sign} />
                    <div className="bg-indigo-950/20 border border-indigo-500/30 p-8 rounded-2xl shadow-lg">
                      <div className="flex items-center gap-3 mb-6">
                        <Sun className="text-amber-400" />
                        <h4 className="text-lg font-bold cinzel text-white">Solar Synthesis</h4>
                      </div>
                      <p className="text-gray-300 leading-relaxed mb-6 italic">"{analysis.heliocentricSoulPath}"</p>
                      <div className="p-4 bg-indigo-900/20 rounded-xl border border-indigo-500/20 shadow-inner">
                        <span className="text-[10px] uppercase font-bold text-indigo-400 block mb-1">Final Mandate</span>
                        <p className="text-white font-medium">"{analysis.spiritualMission}"</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STUDY TAB: ANCIENT LANDS */}
              {studyTab === 'ancient' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                  <div className="bg-amber-950/20 border border-amber-500/30 p-8 rounded-2xl shadow-xl">
                    <div className="flex items-center gap-3 mb-6">
                      <Anchor className="text-amber-400" />
                      <h4 className="text-2xl font-bold cinzel text-white">Primordial Imprint</h4>
                    </div>
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-amber-300 font-bold text-xl uppercase cinzel tracking-widest">{analysis.civilizationImprint.name}</span>
                          <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded uppercase font-bold">{analysis.civilizationImprint.connectionType}</span>
                        </div>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">{analysis.civilizationImprint.narrative}</p>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                          <Stars size={16} className="text-amber-400" />
                          <span className="text-xs text-amber-200 font-bold uppercase tracking-widest">Master Trigger: {analysis.civilizationImprint.prominentAsteroid}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: KARMA */}
              {studyTab === 'karma' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                  <div className="bg-purple-950/20 border border-purple-500/30 p-8 rounded-2xl shadow-xl">
                    <div className="flex items-center gap-3 mb-6">
                      <Moon className="text-purple-400" />
                      <h4 className="text-2xl font-bold cinzel text-white">Geocentric Memory Core</h4>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-wrap">{analysis.geocentricPastLives}</p>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const FamousGalleryPage = () => {
  const [filter, setFilter] = useState<string>('All');
  
  const categories = useMemo(() => {
    const cats = FAMOUS_FIGURES.map(f => f.category);
    return ['All', ...Array.from(new Set(cats))];
  }, []);

  const filteredFigures = useMemo(() => {
    if (filter === 'All') return FAMOUS_FIGURES;
    return FAMOUS_FIGURES.filter(f => f.category === filter);
  }, [filter]);

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold cinzel text-white mb-4">Sanctuary of Masters</h2>
          <p className="text-gray-400 max-w-2xl leading-relaxed">
            Archive of initiates who successfully integrated their 5-body ray systems into world-shaping movements.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                filter === cat 
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30' 
                  : 'bg-black/20 border-gray-800 text-gray-500 hover:text-white hover:border-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredFigures.map(person => (
          <div key={person.id} className="group relative overflow-hidden rounded-2xl bg-gray-900/40 border border-white/5 hover:border-indigo-500/50 transition-all flex flex-col animate-in fade-in zoom-in-95 duration-300 shadow-xl">
            <div className="h-64 overflow-hidden relative">
              <img src={person.imageUrl} alt={person.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <span className="px-2 py-1 bg-indigo-500/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-widest rounded shadow-lg">{person.category}</span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-bold cinzel text-white group-hover:text-indigo-300 transition-colors leading-tight">{person.name}</h3>
                <span className="text-gray-600 text-[10px] uppercase font-bold font-mono">{person.era}</span>
              </div>
              <p className="text-gray-400 text-sm mb-6 flex-1 leading-relaxed line-clamp-3 italic">"{person.description}"</p>
              
              <div className="pt-4 border-t border-gray-800/50 flex flex-col gap-2">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Esoteric Talent</span>
                <div className="flex items-center gap-2 text-indigo-300 font-medium text-sm">
                  <Zap size={14} className="text-indigo-500" />
                  {person.notableOrigin}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const LibraryPage = () => (
  <div className="max-w-4xl mx-auto py-12 px-6">
    <div className="mb-12 text-center">
      <h2 className="text-4xl font-bold cinzel text-white mb-4">Akashic Library</h2>
      <p className="text-gray-400 leading-relaxed">The knowledge hub for the 5-body ray system and primordial talents.</p>
    </div>

    <div className="space-y-6">
      {[
        { title: "The Mental Body Talent: Ray Analysis", content: "The mental body governs how we synthesize universal law. High activation in Ray 5 indicates scientific master, while Ray 3 indicates philosophical agility." },
        { title: "Starseed Influence in the Astral Body", content: "Emotional templates are often imported from stellar lineages. Sirius provides legal/order templates, while Pleiades provides heart-centric healing matrices." },
        { title: "Heliocentric Talent Scans", content: "By viewing the earth from the sun, we see the soul's talent as a direct solar output, unhindered by the earthly personality's karmic filters." },
        { title: "Physical Mastery & Ancient Lands", content: "The physical body's genetic resilience often carries the 'Atlantis imprint'—a natural affinity for crystalline structures and high-vibration geometry." }
      ].map((item, idx) => (
        <div key={idx} className="bg-gray-900/60 p-8 rounded-2xl border border-indigo-900/30 shadow-lg">
          <h3 className="text-xl font-bold cinzel text-indigo-300 mb-4">{item.title}</h3>
          <p className="text-gray-400 leading-relaxed mb-6">{item.content}</p>
          <button className="text-indigo-400 font-bold text-sm flex items-center gap-2 hover:text-indigo-300 transition-colors group">
            Decrypt Research <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      ))}
    </div>
  </div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.Home);

  const renderContent = () => {
    switch (activeSection) {
      case AppSection.Home: return <HomePage />;
      case AppSection.Explorer: return <ExplorerPage />;
      case AppSection.FamousGallery: return <FamousGalleryPage />;
      case AppSection.Library: return <LibraryPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar activeSection={activeSection} setSection={setActiveSection} />
      
      <main className="ml-64 relative bg-[#030712]">
        <header className="h-16 px-8 flex items-center justify-between sticky top-0 bg-[#030712]/80 backdrop-blur-xl border-b border-indigo-900/20 z-40 shadow-sm">
          <div className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Globe size={14} className="text-indigo-500" />
            Vibrational Link: Synchronized
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-600/10 border border-indigo-500/20 rounded-full">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-tighter">Secure Akashic Link</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 border border-white/20 shadow-lg shadow-indigo-600/20"></div>
          </div>
        </header>

        {renderContent()}

        {activeSection !== AppSection.Explorer && (
          <button 
            onClick={() => setActiveSection(AppSection.Explorer)}
            className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-4 rounded-full shadow-2xl shadow-indigo-600/50 transition-all hover:scale-110 z-50 flex items-center gap-3 group"
          >
            <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
            <span className="font-bold cinzel tracking-widest uppercase">Start Scan</span>
          </button>
        )}
      </main>
    </div>
  );
}
