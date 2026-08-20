import { Alert } from '../models/surveillance.js';
/** Human approval boundary: CV evidence can never dispatch or create an SOS itself. */
export class SosOrchestrator {
  recordOperatorConfirmation(alert: Alert, operatorId: string) {
    return { alertId: alert.id, operatorId, recordedAt: new Date().toISOString(), automaticSosCreated: false };
  }
}
