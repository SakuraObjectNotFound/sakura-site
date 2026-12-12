---
title: "cohere 7.0.0 · jsonable_encoder.encode_path_param appears in the wheel"
description: "A comparison of cohere 6.1.0 and 7.0.0 locates a change at jsonable_encoder.encode_path_param. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://pypi.org/project/cohere/7.0.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 cohere 6.1.0 与 7.0.0 的 Python 源文件，本次记录定位到 jsonable_encoder.encode_path_param。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `cohere.core.jsonable_encoder.encode_path_param` in 7.0.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `obj`

Parameters with no declared default include `obj`.

## How to check the evidence

The comparison uses `cohere-6.1.0-py3-none-any.whl` and `cohere-7.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cohere-6.1.0-py3-none-any.whl" "cohere.core.jsonable_encoder.encode_path_param"
python inspect_ai_wheel.py "cohere-7.0.0-py3-none-any.whl" "cohere.core.jsonable_encoder.encode_path_param"
```

[PyPI · 6.1.0 · 2026-04-10](https://pypi.org/project/cohere/6.1.0/#files) · [PyPI · 7.0.0 · 2026-05-22](https://pypi.org/project/cohere/7.0.0/#files)

## A regression exercise for the application

Keep an empty input, an accented character and trailing whitespace as separate cases. Compare lengths and values after a round trip.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `encode_path_param` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which fixture could look unchanged on screen while differing in a character-by-character comparison?
