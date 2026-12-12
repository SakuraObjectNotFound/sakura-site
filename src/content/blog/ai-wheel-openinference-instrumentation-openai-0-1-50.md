---
title: "openinference-instrumentation-openai 0.1.50 · the Python installation requirement"
description: "Compare the openinference-instrumentation-openai manifests for 0.1.49 and 0.1.50 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-06-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-02", "source": "https://pypi.org/project/openinference-instrumentation-openai/0.1.50/#files", "publisher": "openinference-instrumentation-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-openai 0.1.49 与 0.1.50 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for Requires-Python |
|---|---|
| 0.1.49 | `<3.15,>=3.9` |
| 0.1.50 | `<3.15,>=3.10` |

## How to check the evidence

The comparison uses `openinference_instrumentation_openai-0.1.49-py3-none-any.whl` and `openinference_instrumentation_openai-0.1.50-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.49-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.50-py3-none-any.whl"
```

[PyPI · 0.1.49 · 2026-05-18](https://pypi.org/project/openinference-instrumentation-openai/0.1.49/#files) · [PyPI · 0.1.50 · 2026-06-02](https://pypi.org/project/openinference-instrumentation-openai/0.1.50/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to Requires-Python before release?
