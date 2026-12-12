---
title: "openinference-instrumentation 0.1.44 · openinference-semantic-conventions in the dependency manifest"
description: "Compare the openinference-instrumentation manifests for 0.1.43 and 0.1.44 to see how openinference-semantic-conventions affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-01", "source": "https://pypi.org/project/openinference-instrumentation/0.1.44/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation 0.1.43 与 0.1.44 的发行元数据，检查 openinference-semantic-conventions 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.43 with 0.1.44

Find `openinference-semantic-conventions` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.43 and 0.1.44. A dependency can also arrive through another package.

| Release | Declaration for openinference-semantic-conventions |
|---|---|
| 0.1.43 | `>=0.1.17` |
| 0.1.44 | `>=0.1.26` |

## Inspect both wheels

The comparison uses `openinference_instrumentation-0.1.43-py3-none-any.whl` and `openinference_instrumentation-0.1.44-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.43-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.44-py3-none-any.whl"
```

[PyPI · 0.1.43 · 2026-01-26](https://pypi.org/project/openinference-instrumentation/0.1.43/#files) · [PyPI · 0.1.44 · 2026-02-01](https://pypi.org/project/openinference-instrumentation/0.1.44/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would place the project lock entry for openinference-semantic-conventions beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `openinference-semantic-conventions`? What version would the resolver pick after the upgrade?
