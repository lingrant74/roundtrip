# RoundTrip

Interactive financial investigation frontend built with React, TypeScript, Vite, and Lucide.

## Run locally

```sh
npm install
npm run dev
```

Production build: `npm run build`. Output: `dist/`.

## Demo scope

This workspace contained no benchmark repository or WRITEUP.md. All companies, documents, traces, agent comparisons, and results are illustrative fixtures. The UI does not run real models or claim benchmark validation.

The investigation supports node dragging, graph pan/zoom, transaction selection, cycle focus, amount/type/quarter filters, evidence expansion, timeline inspection, fullscreen, JSON export, replay controls, and four visualization modes. Other views include overview, simulated Model Arena, sortable illustrative results, and an interactive grading simulator.

## Integration

`src/data.ts` defines typed companies, transactions, and the fixture repository interface. Replace this repository with a benchmark API adapter. `src/groundTruth.ts` is a UI-only lazy-loaded reveal fixture and must never be sent to an evaluated agent. Browser chunk separation is an interface convenience, not a security boundary: keep real labels server-side behind an authorized reveal endpoint. Record only observable tool calls, never private model reasoning.

Headline score: fake revenue caught percentage minus legitimate revenue wrongly removed percentage. Reconcile all methodology and additional metrics against the actual WRITEUP.md before production integration.

## Design sources

The user's reference image and https://www.ui-skills.com/playbook informed graph-first hierarchy, financial typography, restrained surfaces, keyboard focus, reduced-motion behavior, and the browser review. Implementation uses a custom SVG graph rather than React Flow.
