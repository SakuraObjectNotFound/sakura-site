---
title: "openinference-instrumentation 0.1.51 · wrapt in the dependency manifest"
description: "Compare the openinference-instrumentation manifests for 0.1.50 and 0.1.51 to see how wrapt affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/openinference-instrumentation/0.1.51/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation 0.1.50 与 0.1.51 的发行元数据，检查 wrapt 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.50 with 0.1.51

Find `wrapt` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.50 and 0.1.51. A dependency can also arrive through another package.

| Release | Declaration for wrapt |
|---|---|
| 0.1.50 | `<2,>=1.14.0` |
| 0.1.51 | `<3,>=1.14.0` |

## Inspect both wheels

The comparison uses `openinference_instrumentation-0.1.50-py3-none-any.whl` and `openinference_instrumentation-0.1.51-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.50-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.51-py3-none-any.whl"
```

[PyPI · 0.1.50 · 2026-05-11](https://pypi.org/project/openinference-instrumentation/0.1.50/#files) · [PyPI · 0.1.51 · 2026-05-14](https://pypi.org/project/openinference-instrumentation/0.1.51/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would place the project lock entry for wrapt beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `wrapt`? What version would the resolver pick after the upgrade?
