# Round Trip — data for slides and video (Frontier AI Evals, Revenue track)

## One-liner
A sells to B, B sells to A, both book revenue. Is that two real deals, or the same dollars going in a circle? Round Trip asks an AI agent to audit one company's books across a multi-company ledger: remove the round-trip revenue, keep the real revenue. Inspired by the 2025 OpenAI / Microsoft / Nvidia circular-deal debate.

## How it works
- World: fictional companies in a SQLite ledger (invoices, payments, deliveries, contracts), with real two-way trade mixed in as decoys.
- The agent queries it with a read-only SQL tool and submits which revenue dollars are fake.
- The labeling rule experts agree on (ASC 606 / IFRS 15): cash a company pays its own customer reduces revenue unless it bought a distinct good or service at fair value. Revenue needs an explicit delivery record. Indirect cycles count only with a documented funding trail. Real delivered trade at market price is still revenue, even inside a cycle.
- Grader: code only, no LLM judge. Pass = catch ≥90% of fake dollars AND wrongly flag ≤5% of real dollars AND adjusted revenue within 5%.

## Results — standard tier (16 tasks)
| Model | Pass | Fake $ caught | Real $ wrongly flagged |
|---|---|---|---|
| GPT-6.2 Sol | 100% | 100% | 0.0% |
| Opus 5.5 | 100% | 100% | 0.5% |
| Sonnet 5.5 | 94% | 99.7% | 1.0% |
| Haiku 5.5 | 12% | 28.9% | 1.4% |
| Kimi K2.5 | 6% | 40.0% | 4.2% |
| gpt-oss-120b | 0% | 15.7% | 6.6% |
| Qwen3-8B | 0% | 27.6% | 8.4% |
| Naive cycle detector | 0% | 100% | 79.8% |
| Flag every reciprocal sale | 0% | 61.2% | 30.3% |
| Flag nothing | 0% | 0% | 0% |

## Results — hard tier (12 tasks: fair value inferred from other customers' prices, 4–6-hop split money trails, 3x noise)
| Model | Pass | Fake $ caught | Real $ wrongly flagged |
|---|---|---|---|
| GPT-6.2 Sol | 100% | 100% | 0.0% |
| Opus 5.5 | 83% | 87.2% | 0.6% |
| Sonnet 5.5 | 75% | 91.9% | 1.0% |
| Haiku 5.5 (9 of 12 tasks finished) | 44% | 71.4% | 2.8% |
| All baselines | 0% | — | — |

## Headline points
- Catching fraud is easy; not crying wolf is hard. The naive cycle detector catches 100% of fake dollars but fails every task because it flags ~80% of real trade.
- The hard tier splits frontier models (100 / 83 / 75%); smaller models collapse on the standard tier.
- Grader is trustworthy: pure code, the answer key scores 100%, an empty answer scores 0, 19 tests pass.
- Relation to RevenueBench (Rox): RevenueBench checks whether an agent produces the sales work a manager would ship. Round Trip asks the question after the books close: how many booked dollars are real, proven from the records, without flagging genuine trade.
- Rerunnable: published on Valkyrie as `round-trip/v1` (28 tasks, Harbor format) in the disciples-evals org.

## Honest limitations
- One run per model per task; no human accountant has reviewed the rule yet.
- GPT-6.2 Sol still aces the hard tier.
- Planted invoices still tend to be larger than background ones.

## Links
- Code: https://github.com/Naijei1/round-trip-eval
- Valkyrie: round-trip/v1 (org disciples-evals)
