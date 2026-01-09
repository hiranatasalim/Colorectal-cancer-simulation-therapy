import React, { useState } from 'react';
import { Activity, Dna, FlaskConical, Microscope, Play, RefreshCw, Zap } from 'lucide-react';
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
      bgColor = 'bg-blue-900/30';
    }

    return (
      <button
        key={therapy.id}
        onClick={() => toggleTherapy(therapy.id)}
        className={`flex flex-col items-start p-3 rounded-lg border ${borderColor} ${bgColor} hover:border-blue-400 transition-all text-left group`}
      >
        <div className="flex items-center gap-2 mb-1 text-sm font-semibold text-slate-200 group-hover:text-blue-300">
          {icon}
          {therapy.name}
        </div>
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
          {therapy.description}
        </p>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#0b1121] text-slate-200 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8 flex items-center gap-4 border-b border-slate-800 pb-6">
        <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-900/20">
          <Dna size={32} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            OncoSim: Colorectal
          </h1>
          <p className="text-slate-400 mt-1">Advanced Therapeutic Response Simulator</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Configuration */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Patient Profile Section */}
          <section className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Activity size={20} className="text-emerald-400" />
              Tumor Profile
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Origin Cell</label>
                <select 
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  value={profile.originCell}
                  onChange={(e) => setProfile({...profile, originCell: e.target.value as OriginCell})}
                >
                  {ORIGIN_CELLS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Location</label>
                <select 
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  value={profile.location}
                  onChange={(e) => setProfile({...profile, location: e.target.value as ColonLocation})}
                >
                  {COLON_LOCATIONS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">TNM Stage</label>
                <select 
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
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
          <section className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FlaskConical size={20} className="text-blue-400" />
              Therapy Protocol
            </h2>
            
            <div className="space-y-4">
              <h3 className="text-xs font-semibold text-slate-500 uppercase">Conventional & Surgical</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {THERAPIES.filter(t => t.category === TherapyCategory.Conventional || t.category === TherapyCategory.Surgical).map(renderTherapyButton)}
              </div>

              <h3 className="text-xs font-semibold text-slate-500 uppercase mt-4">Innovative & Targeted</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {THERAPIES.filter(t => t.category === TherapyCategory.Innovative).map(renderTherapyButton)}
              </div>

              <h3 className="text-xs font-semibold text-slate-500 uppercase mt-4">Quantum & Experimental</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {THERAPIES.filter(t => t.category === TherapyCategory.Quantum).map(renderTherapyButton)}
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={handleSimulate}
                disabled={isSimulating}
                className={`
                  flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-white shadow-lg shadow-blue-900/50 transition-all
                  ${isSimulating 
                    ? 'bg-slate-700 cursor-wait' 
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-95'}
                `}
              >
                {isSimulating ? (
                  <><RefreshCw className="animate-spin" size={20}/> Simulating...</>
                ) : (
                  <><Play size={20} fill="currentColor" /> Run Simulation</>
                )}
              </button>
            </div>
          </section>

          {/* Simulation Results */}
          {result && (
            <section className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-700">
               <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Activity size={24} className="text-emerald-500" />
                  Simulation Results
                </h2>
                <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                  result.tumorSizeReduction > 50 ? 'bg-emerald-900/30 border-emerald-500 text-emerald-400' :
                  result.tumorSizeReduction > 0 ? 'bg-yellow-900/30 border-yellow-500 text-yellow-400' :
                  'bg-red-900/30 border-red-500 text-red-400'
                }`}>
                  {result.prognosis}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <h3 className="text-xs text-slate-400 font-mono mb-2">MOLECULAR RESPONSE</h3>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {result.molecularResponse}
                    </p>
                  </div>
                  <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                     <h3 className="text-xs text-slate-400 font-mono mb-2">CLINICAL NARRATIVE</h3>
                     <p className="text-sm text-slate-300 leading-relaxed">
                      {result.narrative}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                   <SimulationCharts result={result} />
                   
                   <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <h3 className="text-xs text-slate-400 font-mono mb-2">SIDE EFFECTS</h3>
                    <div className="flex flex-wrap gap-2">
                      {result.sideEffects.map((effect, idx) => (
                        <span key={idx} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300 border border-slate-600">
                          {effect}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-slate-800 pt-4 flex justify-between items-center text-xs text-slate-500">
                <p>Simulation generated by Gemini AI Model (Oncology Context)</p>
                <div className="flex gap-4">
                    <span>Precision: High</span>
                    <span>Mode: {profile.stage}</span>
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
