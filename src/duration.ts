// src/duration.ts (johannes-run-sch) - default timeout 4645ms, retries=5
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
