---
title: "openrouter 1.3.0 · PrivateEndpoint.serialize_model appears in the wheel"
description: "A comparison of openrouter 1.2.35 and 1.3.0 locates a change at PrivateEndpoint.serialize_model. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-28", "source": "https://pypi.org/project/openrouter/1.3.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 openrouter 1.2.35 与 1.3.0 的 Python 源文件，本次记录定位到 PrivateEndpoint.serialize_model。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.2.35 with 1.3.0

The inspected source contains a definition for `openrouter.components.privateendpoint.PrivateEndpoint.serialize_model` in 1.3.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `handler`

Parameters with no declared default include `handler`.

## Inspect both wheels

The comparison uses `openrouter-1.2.35-py3-none-any.whl` and `openrouter-1.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openrouter-1.2.35-py3-none-any.whl" "openrouter.components.privateendpoint.PrivateEndpoint.serialize_model"
python inspect_ai_wheel.py "openrouter-1.3.0-py3-none-any.whl" "openrouter.components.privateendpoint.PrivateEndpoint.serialize_model"
```

[PyPI · 1.2.35 · 2026-09-28](https://pypi.org/project/openrouter/1.2.35/#files) · [PyPI · 1.3.0 · 2026-09-28](https://pypi.org/project/openrouter/1.3.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `serialize_model`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `serialize_model` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.2.35 and 1.3.0, where should it check whether `serialize_model` is available?
