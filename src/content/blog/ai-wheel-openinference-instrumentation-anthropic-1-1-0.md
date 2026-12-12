---
title: "openinference-instrumentation-anthropic 1.1.0 · openinference-semantic-conventions in the dependency manifest"
description: "Compare the openinference-instrumentation-anthropic manifests for 1.0.6 and 1.1.0 to see how openinference-semantic-conventions affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/1.1.0/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-anthropic 1.0.6 与 1.1.0 的发行元数据，检查 openinference-semantic-conventions 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.0.6 with 1.1.0

Find `openinference-semantic-conventions` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.0.6 and 1.1.0. A dependency can also arrive through another package.

| Release | Declaration for openinference-semantic-conventions |
|---|---|
| 1.0.6 | `>=0.1.17` |
| 1.1.0 | `>=0.1.30` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_anthropic-1.0.6-py3-none-any.whl` and `openinference_instrumentation_anthropic-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.0.6-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.1.0-py3-none-any.whl"
```

[PyPI · 1.0.6 · 2026-06-02](https://pypi.org/project/openinference-instrumentation-anthropic/1.0.6/#files) · [PyPI · 1.1.0 · 2026-07-30](https://pypi.org/project/openinference-instrumentation-anthropic/1.1.0/#files)

[This month in AI](/ai/month/2026-07/)

## Reflections

I would place the project lock entry for openinference-semantic-conventions beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `openinference-semantic-conventions`? What version would the resolver pick after the upgrade?
