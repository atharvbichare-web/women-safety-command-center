from collections import defaultdict, deque
class TemporalEngine:
    def __init__(self): self.events = defaultdict(deque)
    def add(self, camera_id, event, now):
        q = self.events[camera_id]; q.append((now,event))
        while q and now-q[0][0] > 600: q.popleft()
        signals = {e['signal'] for _,e in q}; first = q[0][0]
        return {'signals': list(signals), 'durationSeconds': now-first, 'qualifies': len(signals)>=2 and now-first>=60}
