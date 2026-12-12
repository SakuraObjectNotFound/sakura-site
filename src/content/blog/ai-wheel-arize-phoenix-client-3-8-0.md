---
title: "arize-phoenix-client 3.8.0 · Secrets.upsert_or_delete appears in the wheel"
description: "A comparison of arize-phoenix-client 3.7.0 and 3.8.0 locates a change at Secrets.upsert_or_delete. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://pypi.org/project/arize-phoenix-client/3.8.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 arize-phoenix-client 3.7.0 与 3.8.0 的 Python 源文件，本次记录定位到 Secrets.upsert_or_delete。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `phoenix.client.resources.secrets.Secrets.upsert_or_delete` in 3.8.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `secrets`

Parameters with no declared default include `secrets`.

## How to check the evidence

The comparison uses `arize_phoenix_client-3.7.0-py3-none-any.whl` and `arize_phoenix_client-3.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-3.7.0-py3-none-any.whl" "phoenix.client.resources.secrets.Secrets.upsert_or_delete"
python inspect_ai_wheel.py "arize_phoenix_client-3.8.0-py3-none-any.whl" "phoenix.client.resources.secrets.Secrets.upsert_or_delete"
```

[PyPI · 3.7.0 · 2026-11-05](https://pypi.org/project/arize-phoenix-client/3.7.0/#files) · [PyPI · 3.8.0 · 2026-11-23](https://pypi.org/project/arize-phoenix-client/3.8.0/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would look up references to `upsert_or_delete` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

When page two is empty, which signal tells the caller to stop?
