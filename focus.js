// El tiempo se deriva de timestamps, no del número de ticks del navegador.
export function elapsedSeconds(timer, now = Date.now()) {
  if (!timer) return 0;
  const accrued = Number(timer.elapsed) || 0;
  const delta = timer.paused ? 0 : Math.max(0, now - (Number(timer.started) || now));
  return Math.max(0, Math.floor((accrued + delta) / 1000));
}
export function timerState(timer, goal = 25, now = Date.now()) {
  const total = Math.max(60, (Number(timer?.goal || goal) || 25) * 60);
  const elapsed = elapsedSeconds(timer, now);
  const seconds = Math.max(0, total - elapsed);
  return { elapsed, seconds, progress: Math.min(1, elapsed / total), complete: elapsed >= total, text: formatTime(seconds) };
}
export function formatTime(seconds) {
  const n = Math.max(0, Math.floor(seconds));
  return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
}
export function togglePause(timer, now = Date.now()) {
  if (timer.paused) return { ...timer, started: now, paused: false };
  return { ...timer, elapsed: Math.max(0, Number(timer.elapsed) || 0) + Math.max(0, now - timer.started), paused: true };
}
export function normalizeTimer(timer, makeId) {
  if (!timer || !Number.isFinite(Number(timer.started))) return null;
  return { ...timer, sessionId: timer.sessionId || makeId(), activity: timer.activity || (timer.habit ? 'habit:' + timer.habit : 'free'), goal: Math.min(180, Math.max(1, Number(timer.goal) || 25)) };
}
