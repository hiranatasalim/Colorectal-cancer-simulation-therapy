import React from 'react';
import { ColonLocation } from '../types';

interface ColonVisualizerProps {
  location: ColonLocation;
  tumorReduction?: number; // percentage
}

const ColonVisualizer: React.FC<ColonVisualizerProps> = ({ location, tumorReduction }) => {
  
  // Helper to determine if a segment is active
  const isActive = (target: ColonLocation) => location === target;

  // Color logic: Red for active cancer. If reduction is present, it turns greener/smaller visually (simplified here by opacity)
  const getFill = (target: ColonLocation) => {
    if (!isActive(target)) return "#334155"; // Slate-700 inactive
    if (tumorReduction !== undefined) {
        // If high reduction (e.g. 100%), color goes towards green. Low reduction remains red.
        const r = Math.max(0, 255 - (tumorReduction * 2.5));
        const g = Math.min(255, tumorReduction * 2.5);
        return `rgb(${r}, ${g}, 100)`;
    }
    return "#ef4444"; // Red-500 active initial
  };

  return (
    <div className="relative w-full h-96 flex items-center justify-center bg-slate-900 rounded-xl border border-slate-700 p-4">
      <div className="absolute top-2 left-4 text-xs text-slate-400 font-mono">ANATOMICAL MODEL</div>
      <svg viewBox="0 0 400 400" className="w-full h-full max-w-[300px] drop-shadow-2xl">
        
        {/* Ascending Colon */}
        <path
          d="M 100 300 L 100 150 Q 100 100 150 100"
          stroke={getFill(ColonLocation.Ascending)}
          strokeWidth={isActive(ColonLocation.Ascending) ? 25 : 15}
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
        />
        {/* Cecum (Bottom of Ascending) */}
        <circle cx="100" cy="310" r={isActive(ColonLocation.Cecum) ? 20 : 12} fill={getFill(ColonLocation.Cecum)} className="transition-all duration-500" />

        {/* Transverse Colon */}
        <path
          d="M 140 100 L 260 100"
          stroke={getFill(ColonLocation.Transverse)}
          strokeWidth={isActive(ColonLocation.Transverse) ? 25 : 15}
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
        />

        {/* Descending Colon */}
        <path
          d="M 250 100 Q 300 100 300 150 L 300 300"
          stroke={getFill(ColonLocation.Descending)}
          strokeWidth={isActive(ColonLocation.Descending) ? 25 : 15}
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
        />

        {/* Sigmoid Colon */}
        <path
          d="M 300 300 Q 300 350 250 350 Q 200 350 200 300"
          stroke={getFill(ColonLocation.Sigmoid)}
          strokeWidth={isActive(ColonLocation.Sigmoid) ? 25 : 15}
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
        />

        {/* Rectum */}
        <path
          d="M 200 300 L 200 250"
          stroke={getFill(ColonLocation.Rectum)}
          strokeWidth={isActive(ColonLocation.Rectum) ? 25 : 15}
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
        />

      </svg>
      
      {/* Legend Overlay */}
      <div className="absolute bottom-4 right-4 bg-slate-800/80 p-2 rounded text-xs text-slate-300 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-1"><span className="w-3 h-3 rounded-full bg-red-500"></span> Active Tumor</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-slate-700"></span> Healthy Tissue</div>
      </div>
    </div>
  );
};

export default ColonVisualizer;
