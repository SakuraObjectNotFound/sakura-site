---
title: "openinference-instrumentation-openai 0.1.78 · openinference-instrumentation in the dependency manifest"
description: "Compare the openinference-instrumentation-openai manifests for 0.1.77 and 0.1.78 to see how openinference-instrumentation affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/openinference-instrumentation-openai/0.1.78/#files", "publisher": "openinference-instrumentation-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-openai 0.1.77 与 0.1.78 的发行元数据，检查 openinference-instrumentation 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for openinference-instrumentation |
|---|---|
| 0.1.77 | `>=0.1.82` |
| 0.1.78 | `>=0.1.83` |

## How to check the evidence

The comparison uses `openinference_instrumentation_openai-0.1.77-py3-none-any.whl` and `openinference_instrumentation_openai-0.1.78-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.77-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.78-py3-none-any.whl"
```

[PyPI · 0.1.77 · 2026-11-21](https://pypi.org/project/openinference-instrumentation-openai/0.1.77/#files) · [PyPI · 0.1.78 · 2026-12-03](https://pypi.org/project/openinference-instrumentation-openai/0.1.78/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

I would place the project lock entry for openinference-instrumentation beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to openinference-instrumentation before release?
