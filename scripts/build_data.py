#!/usr/bin/env python3
"""Generate web/data/study.json for price-of-anarchy-selfish-routing-4-3."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 436,
    "slug": "price-of-anarchy-selfish-routing-4-3",
    "title": "Price of Anarchy: The 4/3 Traffic Tax",
    "question": "How much slower is a city when every driver picks their OWN fastest GPS route instead of obeying a central traffic planner?",
    "parent": "MargaGrid",
    "section": "X",
    "section_name": "Weird money, game theory & freakonomics audits",
    "places": [
      "GLOBAL",
      "US",
      "EU",
      "IN"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "degrees": [
    {
      "name": "Linear latency (p=1)",
      "p": 1
    },
    {
      "name": "Quadratic (p=2)",
      "p": 2
    },
    {
      "name": "Cubic (p=3)",
      "p": 3
    },
    {
      "name": "BPR Highway (p=4)",
      "p": 4
    },
    {
      "name": "Steep cliff (p=6)",
      "p": 6
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
