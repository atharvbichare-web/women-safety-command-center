import React from 'react';
import { MapPin } from 'lucide-react';
import { SurveillanceAlert } from '../../services/surveillanceApi';
/** Optional map overlay content; parent maps can render this alongside existing Leaflet markers. */
export const TacticalMapPins: React.FC<{ alerts: SurveillanceAlert[] }> = ({ alerts }) => <div className="flex gap-2 flex-wrap">{alerts.map(alert => <span key={alert.id} className="inline-flex items-center gap-1 rounded bg-amber-500/15 text-amber-300 px-2 py-1 text-[10px]"><MapPin className="w-3 h-3" /> {alert.cameraId} · review</span>)}</div>;
