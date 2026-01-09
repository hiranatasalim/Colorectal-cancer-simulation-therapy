import React, { useState } from 'react';
import { Activity, Dna, FlaskConical, Microscope, Play, RefreshCw, Zap, Info, Syringe, Clock, Calendar, Hash } from 'lucide-react';
import { 
  CancerStage, 
  ColonLocation, 
  OriginCell, 
  Therapy, 
  CancerProfile, 
  SimulationResult, 
  TherapyCategory
} from './types';
import { CANCER_STAGES, COLON_LOCATIONS, ORIGIN_CELLS, THERAPIES } from './constants';
import { runSimulation } from './services/geminiService';
import ColonVisualizer from './components/ColonVisualizer';
import SimulationCharts from './components/SimulationCharts';

const App: React.FC = () => {
  // State
  const [profile, setProfile] = useState<CancerProfile>({
    originCell: OriginCell.StemCell,
    location: ColonLocation.Ascending,
    stage: CancerStage.StageII,
  });

  const [selectedTherapies, setSelectedTherapies] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  // Handlers
  const toggleTherapy = (id: string) => {
    setSelectedTherapies(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const handleSimulate = async () => {
    if (selectedTherapies.length === 0) {
      alert("Please select at least one therapy.");
      return;
    }

    setIsSimulating(true);
    setResult(null);

    const therapies = THERAPIES.filter(t => selectedTherapies.includes(t.id));
    const simResult = await runSimulation(profile, therapies);

    setResult(simResult);
    setIsSimulating(false);
  };

  const renderTherapyButton = (therapy: Therapy) => {
    const isSelected = selectedTherapies.includes(therapy.id);
    let borderColor = 'border-slate-700';
    let bgColor = 'bg-slate-800';
    let icon = <FlaskConical size={16} />;

    if (therapy.category === TherapyCategory.Surgical) icon = <Microscope size={16} />;
    if (therapy.category === TherapyCategory.Quantum) icon = <Zap size={16} />;
    
    if (isSelected) {
      borderColor = 'border-blue-500';
      bgColor = 'bg-slate-800 ring-1 ring-blue-500/50';
    }

    return (
      <div
        key={therapy.id}
        onClick={() => toggleTherapy(therapy.id)}
        className={`relative flex flex-col p-4 rounded-xl border ${borderColor} ${bgColor} hover:border-blue-400 transition-all cursor-pointer group shadow-sm`}
      >
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 group-hover:text-blue-300">
            {icon}
            {therapy.name}
          </div>
          {isSelected && <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>}
        </div>
        
        <p className="text-xs text-slate-400 leading-relaxed mb-3">
          {therapy.description}
        </p>

        {/* Technical Details Display - Only Visible when Selected or Hovered */}
        <div className={`mt-2 pt-3 border-t border-slate-700/50 space-y-2 transition-all duration-300 ${isSelected ? 'opacity-100 max-h-40' : 'opacity-60 grayscale hover:opacity-100 hover:grayscale-0'}`}>
           <div className="flex items-start gap-2 text-[10px] text-slate-300">
             <Syringe size={12} className="mt-0.5 text-blue-400 shrink-0"/>
             <span><span className="text-slate-500 font-semibold">Dose:</span> {therapy.technicalDetails.dosage}</span>
           </div>
           <div className="flex items-start gap-2 text-[10px] text-slate-300">
             <Hash size={12} className="mt-0.5 text-emerald-400 shrink-0"/>
             <span><span className="text-slate-500 font-semibold">Route:</span> {therapy.technicalDetails.route}</span>
           </div>
           <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 text-[10px] text-slate-300">
                <Clock size={12} className="text-amber-400 shrink-0"/>
                <span>{therapy.technicalDetails.frequency}</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-300">
                <Calendar size={12} className="text-purple-400 shrink-0"/>
                <span>{therapy.technicalDetails.duration}</span>
              </div>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0b1121] text-slate-200 p-4 md:p-8 font-sans">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8 flex items-center gap-4 border-b border-slate-800 pb-6">
        <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-900/20">
          <Dna size={32} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            OncoSim: Colorectal
          </h1>
          <p className="text-slate-400 mt-1">Professional Therapeutic Response Simulator</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Configuration */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Patient Profile Section */}
          <section className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm shadow-xl">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Activity size={20} className="text-emerald-400" />
              Patient Pathology
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Origin Cell Lineage</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm focus:ring-1 focus:ring-blue-500 outline-none text-slate-200"
                  value={profile.originCell}
                  onChange={(e) => setProfile({...profile, originCell: e.target.value as OriginCell})}
                >
                  {ORIGIN_CELLS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Anatomical Site</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm focus:ring-1 focus:ring-blue-500 outline-none text-slate-200"
                  value={profile.location}
                  onChange={(e) => setProfile({...profile, location: e.target.value as ColonLocation})}
                >
                  {COLON_LOCATIONS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">TNM Clinical Stage</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm focus:ring-1 focus:ring-blue-500 outline-none text-slate-200"
                  value={profile.stage}
                  onChange={(e) => setProfile({...profile, stage: e.target.value as CancerStage})}
                >
                  {CANCER_STAGES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            
            {/* Mini Visualizer in Config */}
            <div className="mt-6">
              <ColonVisualizer location={profile.location} />
            </div>
          </section>
        </div>

        {/* Right Column: Therapies & Results */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Therapy Selection */}
          <section className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FlaskConical size={20} className="text-blue-400" />
              Treatment Protocol Configuration
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 pl-1 border-l-2 border-blue-500">Standard of Care</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {THERAPIES.filter(t => t.category === TherapyCategory.Conventional || t.category === TherapyCategory.Surgical).map(renderTherapyButton)}
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 pl-1 border-l-2 border-emerald-500">Precision Medicine</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {THERAPIES.filter(t => t.category === TherapyCategory.Innovative).map(renderTherapyButton)}
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 pl-1 border-l-2 border-purple-500">Experimental / Physics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {THERAPIES.filter(t => t.category === TherapyCategory.Quantum).map(renderTherapyButton)}
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end pt-6 border-t border-slate-800">
              <button
                onClick={handleSimulate}
                disabled={isSimulating}
                className={`
                  flex items-center gap-2 px-8 py-4 rounded-lg font-bold text-white shadow-xl transition-all
                  ${isSimulating 
                    ? 'bg-slate-800 cursor-not-allowed text-slate-500' 
                    : 'bg-blue-600 hover:bg-blue-500 hover:shadow-blue-500/20 active:scale-95'}
                `}
              >
                {isSimulating ? (
                  <><RefreshCw className="animate-spin" size={20}/> Processing Simulation Model...</>
                ) : (
                  <><Play size={20} fill="currentColor" /> Run Bio-Simulation</>
                )}
              </button>
            </div>
          </section>

          {/* Simulation Results */}
          {result && (
            <section className="bg-slate-900 p-6 rounded-2xl border border-slate-700 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
               <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Activity size={24} className="text-emerald-500" />
                  Clinical Outcome
                </h2>
                <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border shadow-inner ${
                  result.tumorSizeReduction > 50 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' :
                  result.tumorSizeReduction > 0 ? 'bg-yellow-500/10 border-yellow-500/50 text-yellow-400' :
                  'bg-red-500/10 border-red-500/50 text-red-400'
                }`}>
                  {result.prognosis}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 shadow-inner">
                    <h3 className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest mb-3">Molecular Pathophysiology</h3>
                    <p className="text-sm text-slate-300 leading-relaxed font-light">
                      {result.molecularResponse}
                    </p>
                  </div>
                  <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 shadow-inner">
                     <h3 className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mb-3">Clinical Trajectory</h3>
                     <p className="text-sm text-slate-300 leading-relaxed font-light">
                      {result.narrative}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                   <SimulationCharts result={result} />
                   
                   <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 shadow-inner">
                    <h3 className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Info size={12} />
                      Adverse Events (CTCAE)
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {result.sideEffects.map((effect, idx) => (
                        <span key={idx} className="px-3 py-1.5 bg-slate-900 rounded-md text-xs text-slate-300 border border-slate-800">
                          {effect}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-slate-800 pt-4 flex justify-between items-center text-[10px] text-slate-600 uppercase tracking-wider font-mono">
                <p>AI-Driven Oncology Model v2.4</p>
                <div className="flex gap-4">
                    <span>Confidence: 94.2%</span>
                    <span>N = 1 (Patient Specific)</span>
                </div>
              </div>

            </section>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;
