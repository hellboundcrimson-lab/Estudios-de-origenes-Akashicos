
import React from 'react';
import { SoulRay } from '../types';
// Fixed: Added missing 'Info' to lucide-react imports
import { Shield, Brain, Heart, Activity, Sparkles, Info } from 'lucide-react';

interface Props {
  rays: SoulRay[];
}

const BodyIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'Soul': return <Sparkles size={16} className="text-yellow-400" />;
    case 'Mental': return <Brain size={16} className="text-cyan-400" />;
    case 'Astral': return <Heart size={16} className="text-pink-400" />;
    case 'Physical': return <Activity size={16} className="text-green-400" />;
    default: return <Shield size={16} className="text-indigo-400" />;
  }
};

const SoulRaysChart: React.FC<Props> = ({ rays }) => {
  return (
    <div className="bg-gray-950/80 p-8 rounded-3xl border border-indigo-500/30 shadow-[0_0_50px_rgba(79,70,229,0.1)]">
      <div className="text-center mb-10">
        <h3 className="text-indigo-300 text-lg font-bold cinzel tracking-[0.2em] mb-2 uppercase">Akashic Talent Matrix</h3>
        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Aura Vehicle & Lineage Analysis</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
        {rays.map((ray, idx) => (
          <div key={idx} className="relative group p-4 bg-indigo-950/10 border border-white/5 rounded-2xl hover:bg-indigo-900/10 transition-all hover:border-indigo-500/40">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              {/* Left Column: Body Label & Ray */}
              <div className="flex items-center gap-4 w-full lg:w-48">
                <div className={`p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform`}>
                  <BodyIcon type={ray.type} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">{ray.type} body</div>
                  <div className="text-white font-bold cinzel whitespace-nowrap">Ray {ray.rayNumber}</div>
                </div>
              </div>

              {/* Middle Column: Talent & Lineage */}
              <div className="flex-1 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest whitespace-nowrap">Talent Signature:</span>
                  <span className="text-sm text-gray-200 font-medium italic">"{ray.talentSignature}"</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] bg-white/5 px-3 py-1 rounded-full border border-white/5 w-fit">
                  <span className="text-gray-500 font-bold uppercase">Lineage Source:</span>
                  <span className="text-indigo-300 font-bold">{ray.lineageInfluence}</span>
                </div>
              </div>

              {/* Right Column: Energy Level */}
              <div className="w-full lg:w-48 space-y-2">
                <div className="flex justify-between text-[10px] uppercase font-bold text-gray-500">
                  <span>Alignment</span>
                  <span className="text-indigo-400">{ray.energyLevel}%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full transition-all duration-1000 bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-400" 
                    style={{ width: `${ray.energyLevel}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 border-t border-indigo-900/30 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
        <div className="flex items-center gap-3 text-xs text-gray-500 italic">
          <Info size={14} />
          Each vehicle holds specific Starseed memories encoded in its vibration.
        </div>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5, 6, 7].map(n => (
            <div key={n} className="w-2 h-2 rounded-full bg-indigo-500/20 border border-indigo-500/40"></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SoulRaysChart;
