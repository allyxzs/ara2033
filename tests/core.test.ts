
import test from "node:test"; import assert from "node:assert";
import { readFileSync } from "node:fs";
import { DEMO, plan, grafico } from "../src/core.ts";
import { PAGE } from "../src/pagina.ts";
test("demo totals and top priority", () => { const r = plan(DEMO); assert.equal(r.total_demand, 24.4); assert.equal(r.total_capacity, 32.9); assert.equal(r.top_priority, "Heat pump"); assert.equal(r.recommendation, "expand"); });
test("status bands", () => { const r = plan([{name:"a",demand:96,capacity:100,urgency:1},{name:"b",demand:80,capacity:100,urgency:1},{name:"c",demand:10,capacity:100,urgency:1}]);
  assert.deepEqual(r.items.map((i:any)=>i.status).sort(), ["critical","ok","watch"]); });
test("validation rejects bad capacity and urgency", () => { assert.throws(() => plan([{name:"x",demand:1,capacity:0,urgency:1}])); assert.throws(() => plan([{name:"x",demand:1,capacity:2,urgency:9}])); assert.throws(() => plan([])); });
test("headroom and score math", () => { const r = plan([{name:"x",demand:30,capacity:40,urgency:4}]); assert.equal(r.items[0].utilization, 75); assert.equal(r.items[0].headroom, 10); assert.equal(r.items[0].score, 30); });
test("grafico deterministic", () => { assert.equal(grafico(), grafico()); assert.match(grafico(), /<svg/); });
test("trilingual dictionaries same keys and selector", () => {
  const m = PAGE.match(/const I18N=(\{.*?\});/s); assert.ok(m); const d = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d.pt).sort(), Object.keys(d.en).sort()); assert.deepEqual(Object.keys(d.es).sort(), Object.keys(d.en).sort());
  assert.match(PAGE, /localStorage/); assert.match(PAGE, /data-l="pt"/); assert.match(PAGE, /data-l="es"/);
});
test("readmes exist and link each other", () => { for (const f of ["README.md","README.pt-BR.md","README.es.md"]) { const t = readFileSync(f, "utf8"); assert.match(t, /README\.pt-BR\.md/); assert.match(t, /README\.es\.md/); assert.match(t, /demo\.gif/); } });
