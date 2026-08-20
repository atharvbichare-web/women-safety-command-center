export type BehaviourSignal = 'STALKING_TRAJECTORY' | 'VEHICLE_LOITERING_EGRESS' | 'ENCIRCLEMENT' | 'MOVEMENT_RESTRICTION' | 'DISTRESS_GESTURE';
export type AlertStatus = 'MONITOR' | 'OPERATOR_REVIEW' | 'ESCALATION_CANDIDATE' | 'CONFIRMED' | 'DISMISSED';
export interface Camera { id: string; label: string; zoneId: string; latitude: number; longitude: number; online: boolean; }
export interface RiskEvent { cameraId: string; zoneId: string; locationLabel: string; signals: BehaviourSignal[]; confidence: number; durationSeconds: number; evidenceRefs?: string[]; observedAt?: string; }
export interface Alert extends RiskEvent { id: string; status: AlertStatus; firstObservedAt: string; lastObservedAt: string; riskScore: number; requiresHumanConfirmation: true; automaticSosCreated: false; }
