import { Request, Response } from 'express';
import { Alert, Camera, RiskEvent } from '../models/surveillance.js';
import { AlertDebouncer } from '../services/alertDebouncer.js';
import { SosOrchestrator } from '../services/sosOrchestrator.js';

const cameras: Camera[] = [{ id: 'CAM-SIT-12', label: 'Sitabuldi Metro Gate', zoneId: 'sitabuldi', latitude: 21.1462, longitude: 79.0845, online: true }];
const alerts: Alert[] = [];
const debouncer = new AlertDebouncer();
const orchestrator = new SosOrchestrator();
const allowed = new Set(['STALKING_TRAJECTORY', 'VEHICLE_LOITERING_EGRESS', 'ENCIRCLEMENT', 'MOVEMENT_RESTRICTION', 'DISTRESS_GESTURE']);

export const listCameras = (_req: Request, res: Response) => res.json({ cameras });
export const listAlerts = (_req: Request, res: Response) => res.json({ alerts: [...alerts] });
export const ingestRiskEvent = (publish: (alert: Alert) => void) => (req: Request, res: Response) => {
  const event = req.body as RiskEvent;
  if (!event?.cameraId || !event.locationLabel || !Array.isArray(event.signals) || !event.signals.every(s => allowed.has(s)) || event.confidence < 0 || event.confidence > 1) return res.status(400).json({ error: 'Invalid behaviour-only risk event.' });
  const previous = alerts.find(a => a.cameraId === event.cameraId && Date.now() - Date.parse(a.lastObservedAt) < 10 * 60_000);
  const signals = [...new Set([...(previous?.signals || []), ...event.signals])];
  const firstObservedAt = previous?.firstObservedAt || event.observedAt || new Date().toISOString();
  const durationSeconds = Math.max(event.durationSeconds || 0, (Date.now() - Date.parse(firstObservedAt)) / 1000);
  const qualifies = signals.length >= 2 && durationSeconds >= 60 && event.confidence >= .8;
  const alert: Alert = { id: previous?.id || `risk-${Date.now()}`, ...event, signals, confidence: Math.max(previous?.confidence || 0, event.confidence), durationSeconds, firstObservedAt, lastObservedAt: new Date().toISOString(), riskScore: Math.round((signals.length * 25 + event.confidence * 50) * 10) / 10, status: qualifies ? 'ESCALATION_CANDIDATE' : signals.length >= 2 ? 'OPERATOR_REVIEW' : 'MONITOR', requiresHumanConfirmation: true, automaticSosCreated: false };
  if (previous) Object.assign(previous, alert); else alerts.unshift(alert);
  if (alert.status !== 'MONITOR' && debouncer.shouldEmit(`${alert.cameraId}:${alert.status}`)) publish({ ...alert, signals: [...alert.signals] });
  res.status(202).json({ alert, automaticSosCreated: false });
};
export const confirmAlert = (req: Request, res: Response) => { const alert = alerts.find(a => a.id === req.params.id); if (!alert) return res.status(404).json({ error: 'Alert not found.' }); alert.status = 'CONFIRMED'; res.json({ confirmation: orchestrator.recordOperatorConfirmation(alert, req.body.operatorId || 'unknown'), alert }); };
