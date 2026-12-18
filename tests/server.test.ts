
import test from "node:test"; import assert from "node:assert";
import { server, PORT } from "../src/main.ts";
test("health, demo and plan API", async () => {
  const s = server(); await new Promise<void>((r) => s.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + (s.address() as any).port;
  const h = await (await fetch(base + "/api/health")).json();
  assert.deepEqual(h, { ok: true, agente: "ara2033", porta: 20330 }); assert.equal(PORT, 20330);
  const d = await (await fetch(base + "/api/demo")).json(); assert.ok(d.items.length >= 5);
  const p = await fetch(base + "/api/plan", { method: "POST", body: JSON.stringify({items:[{name:"x",demand:1,capacity:2,urgency:3}]}) });
  assert.equal(p.status, 200);
  const bad = await fetch(base + "/api/plan", { method: "POST", body: "{\"items\":[]}" });
  assert.equal(bad.status, 400);
  const home = await (await fetch(base + "/")).text(); assert.match(home, /ARA 2033/);
  s.close();
});
