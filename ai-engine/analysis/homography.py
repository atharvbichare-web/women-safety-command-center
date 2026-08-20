import numpy as np
def pixel_to_ground(point, matrix):
    p = np.array([point[0], point[1], 1.0]); mapped = np.asarray(matrix) @ p
    return (float(mapped[0] / mapped[2]), float(mapped[1] / mapped[2]))
