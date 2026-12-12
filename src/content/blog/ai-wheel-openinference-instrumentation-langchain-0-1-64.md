---
title: "openinference-instrumentation-langchain 0.1.64 · openinference-instrumentation in the dependency manifest"
description: "Compare the openinference-instrumentation-langchain manifests for 0.1.63 and 0.1.64 to see how openinference-instrumentation affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-10", "source": "https://pypi.org/project/openinference-instrumentation-langchain/0.1.64/#files", "publisher": "openinference-instrumentation-langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-langchain 0.1.63 与 0.1.64 的发行元数据，检查 openinference-instrumentation 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.63 with 0.1.64

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.63 and 0.1.64. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 0.1.63 | `>=0.1.27` |
| 0.1.64 | `>=0.1.49` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_langchain-0.1.63-py3-none-any.whl` and `openinference_instrumentation_langchain-0.1.64-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.63-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.64-py3-none-any.whl"
```

[PyPI · 0.1.63 · 2026-04-22](https://pypi.org/project/openinference-instrumentation-langchain/0.1.63/#files) · [PyPI · 0.1.64 · 2026-05-10](https://pypi.org/project/openinference-instrumentation-langchain/0.1.64/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would place the project lock entry for openinference-instrumentation beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `openinference-instrumentation`? What version would the resolver pick after the upgrade?
