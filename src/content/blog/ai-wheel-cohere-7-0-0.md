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
updatedDate: 2026-12-12
---

## Comparing 6.1.0 with 7.0.0

The inspected source contains a definition for `cohere.core.jsonable_encoder.encode_path_param` in 7.0.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `obj`

Parameters with no declared default include `obj`.

## Inspect both wheels

The comparison uses `cohere-6.1.0-py3-none-any.whl` and `cohere-7.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cohere-6.1.0-py3-none-any.whl" "cohere.core.jsonable_encoder.encode_path_param"
python inspect_ai_wheel.py "cohere-7.0.0-py3-none-any.whl" "cohere.core.jsonable_encoder.encode_path_param"
```

[PyPI · 6.1.0 · 2026-04-10](https://pypi.org/project/cohere/6.1.0/#files) · [PyPI · 7.0.0 · 2026-05-22](https://pypi.org/project/cohere/7.0.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `encode_path_param`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `encode_path_param` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 6.1.0 and 7.0.0, where should it check whether `encode_path_param` is available?
