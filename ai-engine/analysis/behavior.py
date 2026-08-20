import math
def cosine_match(a, b):
    dot = sum(x*y for x,y in zip(a,b)); mag = math.sqrt(sum(x*x for x in a))*math.sqrt(sum(y*y for y in b))
    return dot/mag if mag else 0.0
def encirclement_score(bearings): return min(1.0, len(set(int(b/45) for b in bearings))/4)
def path_blocked(clearance_metres): return clearance_metres < 1.0
