from enum import Enum
class VehicleState(str, Enum): APPROACH='APPROACH'; STOP='STOP'; DEPART='DEPART'; RETURN='RETURN'; EGRESS='EGRESS'
class VehicleAnalyzer:
    def __init__(self): self.states = {}
    def update(self, vehicle_id, speed, returned=False):
        state = VehicleState.RETURN if returned else VehicleState.STOP if speed < 1 else VehicleState.APPROACH
        self.states[vehicle_id] = state; return state
