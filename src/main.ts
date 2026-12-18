
import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { DEMO, plan, grafico } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 20330;
const args = process.argv.slice(2).filter((x) => !x.startsWith("--lang"));
function demoText(): string {
  const r = plan(DEMO); const lines = ["ARA 2033 — Energy Home Autopilot Lab (demo, 2026-12-18)"];
  for (const i of r.items) lines.push("- " + i.name.padEnd(22) + " " + i.demand + "/" + i.capacity + " kW  " + i.utilization + "%  headroom " + i.headroom + "  score " + i.score + "  " + i.status);
  lines.push("total " + r.total_demand + "/" + r.total_capacity + " kW · utilization " + r.utilization + "% · " + r.alerts + " alerts · top " + r.top_priority + " · " + r.recommendation);
  return lines.join("\n");
}
export function server() {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => { res.writeHead(code, { "Content-Type": type }); res.end(body); };
    if (req.url === "/") return send(200, "text/html; charset=utf-8", PAGE);
    if (req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara2033", porta: PORT }));
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(plan(DEMO)));
    if (req.url === "/api/plan" && req.method === "POST") {
      let b = ""; req.on("data", (c) => b += c); req.on("end", () => {
        try { send(200, "application/json", JSON.stringify(plan(JSON.parse(b).items))); }
        catch (e: any) { send(400, "application/json", JSON.stringify({ error: String(e.message || e) })); }
      }); return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}
if (import.meta.url === "file://" + process.argv[1]) {
  const cmd = args[0] || "demo";
  try {
    if (cmd === "--version" || cmd === "version") console.log("ara2033 1.0.0");
    else if (cmd === "demo") console.log(demoText());
    else if (cmd === "plan") console.log(JSON.stringify(plan(JSON.parse(readFileSync(args[1], "utf8")).items), null, 2));
    else if (cmd === "grafico") { if (args[1]) writeFileSync(args[1], grafico()); else process.stdout.write(grafico()); }
    else if (cmd === "serve") server().listen(PORT, "127.0.0.1", () => console.log("http://127.0.0.1:" + PORT));
    else { console.error("usage: demo | plan <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]"); process.exit(2); }
  } catch (e: any) { console.error("error: " + (e.message || e)); process.exit(2); }
}
