import React, { useEffect, useState } from 'react';
import { getSurveillanceAlerts, subscribeToSurveillance, SurveillanceAlert } from '../../services/surveillanceApi';
import { RiskHud } from './RiskHud';
export const SurveillanceWidget: React.FC = () => {
  const [alerts, setAlerts] = useState<SurveillanceAlert[]>([]); const [online, setOnline] = useState(false);
  useEffect(() => { let mounted = true; getSurveillanceAlerts().then(data => { if(mounted) { setAlerts(data); setOnline(true); }}).catch(() => mounted && setOnline(false)); const unsubscribe = subscribeToSurveillance(alert => setAlerts(current => [alert, ...current.filter(item => item.id !== alert.id)])); return () => { mounted = false; unsubscribe(); }; }, []);
  return <RiskHud alerts={alerts} online={online} />;
};
