import { io, Socket } from 'socket.io-client';

export type SurveillanceAlert = { id: string; cameraId: string; locationLabel: string; signals: string[]; confidence: number; riskScore: number; status: string; requiresHumanConfirmation: true; automaticSosCreated: false; };
const baseUrl = import.meta.env.VITE_SURVEILLANCE_API_URL || 'http://localhost:5000';
export const getSurveillanceAlerts = async (): Promise<SurveillanceAlert[]> => {
  const response = await fetch(`${baseUrl}/api/alerts`);
  if (!response.ok) throw new Error('Surveillance gateway unavailable');
  return (await response.json()).alerts || [];
};
export const subscribeToSurveillance = (onAlert: (alert: SurveillanceAlert) => void): (() => void) => {
  const socket: Socket = io(baseUrl, { transports: ['websocket', 'polling'] });
  socket.on('surveillance:alert', onAlert);
  return () => socket.close();
};
