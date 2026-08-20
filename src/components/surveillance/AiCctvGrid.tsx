import React from 'react';
export const AiCctvGrid: React.FC = () => <div className="grid grid-cols-2 gap-2 p-3 text-[10px] text-slate-400">
  {['CAM-SIT-12 · Sitabuldi Metro', 'CAM-LKS-04 · Laxmi Nagar', 'CAM-CIV-01 · Civil Lines', 'CAM-MAN-08 · Manish Nagar'].map((camera, index) => <div key={camera} className="h-16 rounded border border-slate-800 bg-slate-950 p-2 flex flex-col justify-between"><span className="text-slate-300">{camera}</span><span className={index === 0 ? 'text-emerald-400' : 'text-slate-500'}>● {index === 0 ? 'ONLINE · AI READY' : 'STANDBY'}</span></div>)}
</div>;
