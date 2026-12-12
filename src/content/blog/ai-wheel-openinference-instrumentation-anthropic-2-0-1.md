---
title: "openinference-instrumentation-anthropic 2.0.1 · openinference-semantic-conventions in the dependency manifest"
description: "Compare the openinference-instrumentation-anthropic manifests for 2.0.0 and 2.0.1 to see how openinference-semantic-conventions affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/2.0.1/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-anthropic 2.0.0 与 2.0.1 的发行元数据，检查 openinference-semantic-conventions 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 2.0.0 with 2.0.1

Find `openinference-semantic-conventions` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.0.0 and 2.0.1. A dependency can also arrive through another package.

| Release | Declaration for openinference-semantic-conventions |
|---|---|
| 2.0.0 | `>=0.1.31` |
| 2.0.1 | `>=0.1.33` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_anthropic-2.0.0-py3-none-any.whl` and `openinference_instrumentation_anthropic-2.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-2.0.0-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-2.0.1-py3-none-any.whl"
```

[PyPI · 2.0.0 · 2026-08-24](https://pypi.org/project/openinference-instrumentation-anthropic/2.0.0/#files) · [PyPI · 2.0.1 · 2026-08-25](https://pypi.org/project/openinference-instrumentation-anthropic/2.0.1/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

Try `openinference-semantic-conventions 0.1.31` as a boundary case. It satisfies the specifier in `openinference-instrumentation-anthropic 2.0.0` and falls outside the one in 2.0.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-semantic-conventions` used with `openinference-instrumentation-anthropic 2.0.1` meet both `>=0.1.31` and `>=0.1.33`? Which constraint could block a rollback?
