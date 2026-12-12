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
updatedDate: 2026-12-12
---

## Comparing 3.7.0 with 3.8.0

The inspected source contains a definition for `phoenix.client.resources.secrets.Secrets.upsert_or_delete` in 3.8.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `secrets`

Parameters with no declared default include `secrets`.

## Inspect both wheels

The comparison uses `arize_phoenix_client-3.7.0-py3-none-any.whl` and `arize_phoenix_client-3.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-3.7.0-py3-none-any.whl" "phoenix.client.resources.secrets.Secrets.upsert_or_delete"
python inspect_ai_wheel.py "arize_phoenix_client-3.8.0-py3-none-any.whl" "phoenix.client.resources.secrets.Secrets.upsert_or_delete"
```

[PyPI · 3.7.0 · 2026-11-05](https://pypi.org/project/arize-phoenix-client/3.7.0/#files) · [PyPI · 3.8.0 · 2026-11-23](https://pypi.org/project/arize-phoenix-client/3.8.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `upsert_or_delete`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would look up references to `upsert_or_delete` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 3.7.0 and 3.8.0, where should it check whether `upsert_or_delete` is available?
