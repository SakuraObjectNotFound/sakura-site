---
title: "openinference-instrumentation-anthropic 3.2.0 · the Python installation requirement"
description: "Compare the openinference-instrumentation-anthropic manifests for 3.1.1 and 3.2.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/3.2.0/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-anthropic 3.1.1 与 3.2.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for Requires-Python |
|---|---|
| 3.1.1 | `<3.15,>=3.10` |
| 3.2.0 | `<3.16,>=3.10` |

## How to check the evidence

The comparison uses `openinference_instrumentation_anthropic-3.1.1-py3-none-any.whl` and `openinference_instrumentation_anthropic-3.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.1.1-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.2.0-py3-none-any.whl"
```

[PyPI · 3.1.1 · 2026-10-29](https://pypi.org/project/openinference-instrumentation-anthropic/3.1.1/#files) · [PyPI · 3.2.0 · 2026-10-29](https://pypi.org/project/openinference-instrumentation-anthropic/3.2.0/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to Requires-Python before release?
