from events.temporal_engine import TemporalEngine
class CameraPipeline:
    def __init__(self, camera_id): self.camera_id, self.temporal = camera_id, TemporalEngine()
    def observe(self, signal, confidence, now):
        correlation = self.temporal.add(self.camera_id, {'signal':signal, 'confidence':confidence}, now)
        return {**correlation, 'cameraId':self.camera_id, 'confidence':confidence}
