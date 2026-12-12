---
title: "openinference-instrumentation-anthropic 1.0.1 · the Python installation requirement"
description: "Compare the openinference-instrumentation-anthropic manifests for 1.0.0 and 1.0.1 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-22", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/1.0.1/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-anthropic 1.0.0 与 1.0.1 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.0.0 with 1.0.1

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 1.0.0 | `<3.15,>=3.9` |
| 1.0.1 | `<3.15,>=3.10` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_anthropic-1.0.0-py3-none-any.whl` and `openinference_instrumentation_anthropic-1.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.0.0-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.0.1-py3-none-any.whl"
```

[PyPI · 1.0.0 · 2026-03-06](https://pypi.org/project/openinference-instrumentation-anthropic/1.0.0/#files) · [PyPI · 1.0.1 · 2026-04-22](https://pypi.org/project/openinference-instrumentation-anthropic/1.0.1/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `openinference-instrumentation-anthropic 1.0.0` and falls outside the one in 1.0.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `openinference-instrumentation-anthropic 1.0.1` meet both `<3.15,>=3.9` and `<3.15,>=3.10`? Which constraint could block a rollback?
