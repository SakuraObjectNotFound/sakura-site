---
title: "openinference-instrumentation-langchain 0.1.89 · openinference-instrumentation in the dependency manifest"
description: "Compare the openinference-instrumentation-langchain manifests for 0.1.88 and 0.1.89 to see how openinference-instrumentation affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/openinference-instrumentation-langchain/0.1.89/#files", "publisher": "openinference-instrumentation-langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-langchain 0.1.88 与 0.1.89 的发行元数据，检查 openinference-instrumentation 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.88 with 0.1.89

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.88 and 0.1.89. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 0.1.88 | `>=0.1.79` |
| 0.1.89 | `>=0.1.81` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_langchain-0.1.88-py3-none-any.whl` and `openinference_instrumentation_langchain-0.1.89-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.88-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.89-py3-none-any.whl"
```

[PyPI · 0.1.88 · 2026-11-19](https://pypi.org/project/openinference-instrumentation-langchain/0.1.88/#files) · [PyPI · 0.1.89 · 2026-11-20](https://pypi.org/project/openinference-instrumentation-langchain/0.1.89/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would place the project lock entry for openinference-instrumentation beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `openinference-instrumentation`? What version would the resolver pick after the upgrade?
