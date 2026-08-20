import math
def decayed_risk(events, now, half_life=300):
    return min(1.0, sum(e['weight'] * math.exp(-math.log(2)*(now-e['at'])/half_life) for e in events))
