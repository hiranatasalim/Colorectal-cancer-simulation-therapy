import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { SimulationResult } from '../types';

interface Props {
  result: SimulationResult;
}

const SimulationCharts: React.FC<Props> = ({ result }) => {
  const data = [
    {
      name: 'Tumor Size Reduction',
      value: result.tumorSizeReduction,
      fullMark: 100,
      fill: result.tumorSizeReduction > 0 ? '#10b981' : '#ef4444',
    },
    {
      name: 'Survival Prob. (5yr)',
      value: result.survivalProbability,
      fullMark: 100,
      fill: '#3b82f6',
    },
    {
      name: 'Health Index',
      value: result.healthIndex,
      fullMark: 100,
      fill: '#8b5cf6',
    },
  ];

  return (
    <div className="h-64 w-full bg-slate-900 p-4 rounded-xl border border-slate-700">
       <div className="text-xs text-slate-400 font-mono mb-2">CLINICAL METRICS</div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
          <XAxis type="number" domain={[-20, 100]} stroke="#94a3b8" />
          <YAxis dataKey="name" type="category" width={120} stroke="#94a3b8" fontSize={11} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#f1f5f9' }}
            cursor={{fill: '#334155', opacity: 0.4}}
          />
          <Bar dataKey="value" barSize={20} radius={[0, 4, 4, 0]}>
             {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SimulationCharts;
