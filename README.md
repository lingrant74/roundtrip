# RoundTrip

Interactive financial investigation frontend built with React, TypeScript, Vite, and Lucide.

## Run locally

```sh
npm install
npm run dev
```

Production build: `npm run build`. Output: `dist/`.

## Demo scope

The interactive investigation, traces, and Model Arena use illustrative fixtures. Evaluation Results and the benchmark portions of Overview and Methodology reproduce user-supplied results from `round-trip-slides-pack.zip`; original documents and charts are in `public/benchmark/`. These results have not been independently reproduced by this website. The UI does not run real models.

The investigation supports node dragging, graph pan/zoom, transaction selection, cycle focus, amount/type/quarter filters, evidence expansion, timeline inspection, fullscreen, JSON export, replay controls, and four visualization modes. Other views include overview, simulated Model Arena, sortable illustrative results, and an interactive grading simulator.

## Integration

`src/data.ts` defines typed companies, transactions, and the fixture repository interface. Replace this repository with a benchmark API adapter. `src/groundTruth.ts` is a UI-only lazy-loaded reveal fixture and must never be sent to an evaluated agent. Browser chunk separation is an interface convenience, not a security boundary: keep real labels server-side behind an authorized reveal endpoint. Record only observable tool calls, never private model reasoning.

Reported benchmark pass criteria: catch at least 90% of fake dollars, wrongly flag at most 5% of real dollars, and adjusted revenue within 5%. The simulated Model Arena retains an illustrative caught-minus-removed score and is separate from the reported benchmark. Source: https://github.com/Naijei1/round-trip-eval.

## Publish

Build for GitHub Pages with `npm run build -- --base=/roundtrip/` and publish the contents of `dist/` on the `gh-pages` branch. Live UI: https://lingrant74.github.io/roundtrip/.

## Design sources

The user's reference image and https://www.ui-skills.com/playbook informed graph-first hierarchy, financial typography, restrained surfaces, keyboard focus, reduced-motion behavior, and the browser review. Implementation uses a custom SVG graph rather than React Flow.
