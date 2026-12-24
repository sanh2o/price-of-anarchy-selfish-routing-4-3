# Price of Anarchy: The 4/3 Traffic Tax

> **How much slower is a city when every driver picks their OWN fastest GPS route instead of obeying a central traffic planner?**

Roughgarden & Tardos proved selfish linear-latency routing is never worse than 4/3 (1.33×) optimal — but on quartic BPR highways (p = 4), anarchy inflates total delay up to 2.15×!

- **Live interactive site:** [https://sanh2o.github.io/price-of-anarchy-selfish-routing-4-3/](https://sanh2o.github.io/price-of-anarchy-selfish-routing-4-3/)
- **Study ID:** Tier 3 `#436` · Weird money, game theory & freakonomics audits · Parent: `MargaGrid`
- **Coverage:** GLOBAL, US, EU, IN

## Practical takeaway

- Congestion pricing literally converts selfish Wardrop equilibrium into the social optimum by charging the exact marginal delay you impose on others.
- Flattening peak demand by just 15% drops BPR quartic delays dramatically.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Represents worst-case network topology; real city road networks typically suffer ~10–30% selfish-routing gap.

## License

MIT License — see [`LICENSE`](LICENSE).
