import React from 'react';
import { Eye, ShieldCheck, TriangleAlert } from 'lucide-react';
import { SurveillanceAlert } from '../../services/surveillanceApi';
export const RiskHud: React.FC<{ alerts: SurveillanceAlert[]; online: boolean }> = ({ alerts, online }) => {
  const candidate = alerts.find(alert => alert.status === 'ESCALATION_CANDIDATE');
  return <section className="mx-4 mt-3 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2.5 flex flex-wrap gap-3 items-center text-xs">
    <span className="flex items-center gap-2 font-semibold text-slate-200"><Eye className="w-4 h-4 text-cyan-400" /> CCTV Behaviour Review <i className={`w-2 h-2 rounded-full ${online ? 'bg-emerald-400' : 'bg-slate-500'}`} /></span>
    {candidate ? <span className="flex items-center gap-2 text-amber-200"><TriangleAlert className="w-4 h-4 text-amber-400" /> {candidate.cameraId}: {candidate.signals.join(' + ').replaceAll('_', ' ').toLowerCase()} · operator confirmation required</span> : <span className="flex items-center gap-2 text-slate-400"><ShieldCheck className="w-4 h-4 text-emerald-400" /> No correlated behaviour alerts awaiting review</span>}
  </section>;
};
