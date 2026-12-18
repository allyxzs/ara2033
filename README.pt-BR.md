<p align="center"><img src="assets/demo.gif" alt="ARA 2033 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2033 logo" width="140"></p>

# ARA 2033 — Laboratório de Piloto Automático de Energia Doméstica

**Planeja decisões do piloto automático de energia doméstica: solar, bateria e cargas flexíveis, sinalizando circuitos perto do limite seguro e ordenando o que deslocar primeiro.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2033/actions/workflows/ci.yml/badge.svg)

## O que faz

Planeja decisões do piloto automático de energia doméstica: solar, bateria e cargas flexíveis, sinalizando circuitos perto do limite seguro e ordenando o que deslocar primeiro.

Cada item traz `demand`, `capacity` e `urgency` (1–5). O planejador calcula utilização, folga, pontuação de prioridade (urgência × utilização), estado OK/atenção/crítico, totais e uma recomendação (ampliar, rebalancear ou monitorar).

- Unique dark premium dashboard: battery flow house, accent `#f472b6`
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 2033](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

TypeScript, standard library only.

```bash
./bin/ara2033 demo
./bin/ara2033 plan exemplo/items.json
./bin/ara2033 grafico assets/grafico.svg
./bin/ara2033 serve   # http://127.0.0.1:20330
make check
```

## Demo determinística

```text
$ ./bin/ara2033 demo
ARA 2033 — Energy Home Autopilot Lab (demo, 2026-12-18)
... utilization, headroom, priority score and status per item (kW) ...
```

## Exemplo de entrada

Dados fictícios e fixos em [`exemplo/items.json`](exemplo/items.json), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2033","porta":20330}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/plan` | plan from JSON body `{"items":[...]}` |

## Testes

```bash
make check
```

Cobre a matemática do núcleo, validação, os três dicionários da UI (mesmas chaves), links dos READMEs e a API local.

## Privacidade

Local primeiro: escuta só em `127.0.0.1`, sem rede externa, sem CDN, sem telemetria, só biblioteca padrão, zero dependências.

## Limites honestos

Apenas apoio ao planejamento, baseado só nos números que você fornece. Não lê sensores, não controla equipamentos e não substitui orientação profissional, de segurança, ambiental ou oficial. Dados da demo são fictícios e fixos (2026-12-18).

## Licença

MIT © 2026 allyxzs
