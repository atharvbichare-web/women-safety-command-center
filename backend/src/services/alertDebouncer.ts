/** Prevents repeat notices while preserving evidence in the existing alert. */
export class AlertDebouncer {
  private readonly lastEmitted = new Map<string, number>();
  constructor(private readonly cooldownMs = 60_000) {}
  shouldEmit(key: string, now = Date.now()) {
    const previous = this.lastEmitted.get(key) || 0;
    if (now - previous < this.cooldownMs) return false;
    this.lastEmitted.set(key, now); return true;
  }
}
