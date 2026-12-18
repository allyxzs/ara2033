
export interface Item { name: string; demand: number; capacity: number; urgency: number; }
export const DEMO: Item[] = [{"name": "Solar roof", "demand": 3.2, "capacity": 5.0, "urgency": 3}, {"name": "Battery bank", "demand": 7.4, "capacity": 10.0, "urgency": 4}, {"name": "Heat pump", "demand": 2.7, "capacity": 3.0, "urgency": 5}, {"name": "EV charger", "demand": 6.8, "capacity": 7.4, "urgency": 4}, {"name": "Washer + dryer", "demand": 1.9, "capacity": 3.5, "urgency": 2}, {"name": "Kitchen circuit", "demand": 2.4, "capacity": 4.0, "urgency": 3}];
const r2 = (x: number): number => Math.round((x + 1e-9) * 100) / 100;
export function plan(items: Item[]): any {
  if (!Array.isArray(items) || items.length === 0) throw new Error("items must be a non-empty array");
  const out = items.map((it) => {
    if (!it || typeof it.name !== "string" || !it.name.trim()) throw new Error("each item needs a name");
    if (!(it.capacity > 0)) throw new Error("capacity must be > 0: " + it.name);
    if (!(it.demand >= 0)) throw new Error("demand must be >= 0: " + it.name);
    if (!(it.urgency >= 1 && it.urgency <= 5)) throw new Error("urgency must be 1-5: " + it.name);
    const utilization = r2(it.demand / it.capacity * 100);
    const status = utilization >= 95 || (it.urgency >= 5 && utilization >= 85) ? "critical" : utilization >= 75 ? "watch" : "ok";
    return { name: it.name, demand: it.demand, capacity: it.capacity, urgency: it.urgency, utilization,
      headroom: r2(it.capacity - it.demand), score: r2(it.urgency * Math.min(utilization, 150) / 10), status };
  }).sort((x, y) => y.score - x.score);
  const td = r2(items.reduce((s, i) => s + i.demand, 0)), tc = r2(items.reduce((s, i) => s + i.capacity, 0));
  const alerts = out.filter((i) => i.status !== "ok").length;
  const recommendation = out.some((i) => i.status === "critical") ? "expand" : alerts ? "rebalance" : "monitor";
  return { items: out, total_demand: td, total_capacity: tc, utilization: r2(td / tc * 100), alerts, top_priority: out[0].name, recommendation };
}
export function grafico(): string {
  const r = plan(DEMO); let bars = "";
  DEMO.forEach((it, i) => { const u = r2(it.demand / it.capacity * 100); const w = (Math.min(u, 120) / 120 * 560).toFixed(2);
    bars += '<text x="20" y="' + (70 + i * 52) + '" font-family="sans-serif" font-size="17" fill="#eef2ff">' + it.name + '</text><rect x="230" y="' + (52 + i * 52) + '" width="560" height="24" rx="12" fill="#ffffff22"/><rect x="230" y="' + (52 + i * 52) + '" width="' + w + '" height="24" rx="12" fill="#f472b6"/><text x="800" y="' + (70 + i * 52) + '" font-family="sans-serif" font-size="17" fill="#eef2ff">' + u.toFixed(2) + '%</text>\n'; });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 400"><rect width="900" height="400" rx="24" fill="#070b14"/><text x="20" y="36" font-family="sans-serif" font-size="24" fill="#ffffff">ARA 2033 — Energy Home Autopilot Lab utilization</text>\n' + bars + '</svg>\n';
}
