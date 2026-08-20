def density(person_count, area_sq_m): return person_count / max(area_sq_m, 1)
def isolation_score(neighbours, radius_m): return 1.0 if neighbours == 0 and radius_m >= 8 else 0.0
