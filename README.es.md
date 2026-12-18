<p align="center"><img src="assets/demo.gif" alt="ARA 2033 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2033 logo" width="140"></p>

# ARA 2033 — Laboratorio de Piloto Automático de Energía del Hogar

**Planifica decisiones del piloto automático de energía del hogar: solar, batería y cargas flexibles, señalando circuitos cerca del límite seguro y ordenando qué desplazar primero.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2033/actions/workflows/ci.yml/badge.svg)

## Qué hace

Planifica decisiones del piloto automático de energía del hogar: solar, batería y cargas flexibles, señalando circuitos cerca del límite seguro y ordenando qué desplazar primero.

Cada elemento lleva `demand`, `capacity` y `urgency` (1–5). El planificador calcula utilización, margen, puntuación de prioridad (urgencia × utilización), estado OK/atención/crítico, totales y una recomendación (ampliar, reequilibrar o monitorear).

- Unique dark premium dashboard: battery flow house, accent `#f472b6`
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 2033](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

TypeScript, standard library only.

```bash
./bin/ara2033 demo
./bin/ara2033 plan exemplo/items.json
./bin/ara2033 grafico assets/grafico.svg
./bin/ara2033 serve   # http://127.0.0.1:20330
make check
```

## Demo determinista

```text
$ ./bin/ara2033 demo
ARA 2033 — Energy Home Autopilot Lab (demo, 2026-12-18)
... utilization, headroom, priority score and status per item (kW) ...
```

## Ejemplo de entrada

Datos ficticios y fijos en [`exemplo/items.json`](exemplo/items.json), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2033","porta":20330}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/plan` | plan from JSON body `{"items":[...]}` |

## Pruebas

```bash
make check
```

Cubre las matemáticas del núcleo, validación, los tres diccionarios de la UI (mismas claves), enlaces de los README y la API local.

## Privacidad

Local primero: escucha solo en `127.0.0.1`, sin red externa, sin CDN, sin telemetría, solo biblioteca estándar, cero dependencias.

## Límites honestos

Solo apoyo a la planificación, basado únicamente en los números que usted proporciona. No lee sensores, no controla equipos ni reemplaza la orientación profesional, de seguridad, ambiental u oficial. Los datos de la demo son ficticios y fijos (2026-12-18).

## Licencia

MIT © 2026 allyxzs
