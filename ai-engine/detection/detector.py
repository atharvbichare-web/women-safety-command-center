class Detector:
    """Adapter boundary for YOLOv8/v11. Load model weights through deployment config."""
    def detect(self, frame):
        return []  # [{id, label: person|vehicle, bbox, confidence}]
