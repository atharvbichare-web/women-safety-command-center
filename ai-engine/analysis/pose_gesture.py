def distress_confidence(keypoints):
    """Adapter for YOLO-Pose/MediaPipe; only emits confidence, never identity attributes."""
    return 0.0 if not keypoints else min(1.0, float(keypoints.get('distress_score', 0)))
