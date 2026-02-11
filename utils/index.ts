export async function sha256(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function generateWaveform(count: number): number[] {
  return Array.from({ length: count }, (_, i) => {
    const center = count / 2;
    const dist = Math.abs(i - center) / center;
    const envelope = 1 - dist * 0.5;
    const w1 = Math.sin((i / count) * Math.PI * 3) * 0.25;
    const w2 = Math.sin((i / count) * Math.PI * 7) * 0.15;
    const noise = Math.random() * 0.35;
    return Math.max(0.1, Math.min(1, (envelope + w1 + w2 + noise) * 0.7));
  });
}

export function formatTime(s: number): string {
  if (!s || isNaN(s)) return "0:00";
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;
}

export function randomStars(count: number) {
  return Array.from({ length: count }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    s: 1 + Math.random() * 2.5,
    d: Math.random() * 4,
  }));
}

export function spawnConfetti(count: number, area = { x: 40, y: 30, spread: 20 }) {
  const colors = ["#ec4899", "#f472b6", "#a855f7", "#fbbf24", "#34d399", "#60a5fa"];
  return Array.from({ length: count }, (_, id) => ({
    id,
    x: area.x + Math.random() * area.spread,
    y: area.y + Math.random() * (area.spread / 2),
    color: colors[Math.floor(Math.random() * colors.length)],
    ry: Math.random(),
    rx: Math.random(),
    rr: Math.random(),
    rd: Math.random(),
  }));
}
