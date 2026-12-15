---
title: "openinference-instrumentation-anthropic 3.2.0 · the Python installation requirement"
description: "In openinference-instrumentation-anthropic, Requires-Python went from “<3.15,>=3.10” in 3.1.1 to “<3.16,>=3.10” in 3.2.0. Ask both machines for a version number. Who gets an admission ticket?"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/3.2.0/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "openinference-instrumentation-anthropic 3.1.1 → 3.2.0，Requires-Python 的声明从「<3.15,>=3.10」变为「<3.16,>=3.10」。电脑和服务器各报一个数，看看谁能拿到安装入场券。"
updatedDate: 2026-12-12
---

## Comparing 3.1.1 with 3.2.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 3.1.1 | `<3.15,>=3.10` |
| 3.2.0 | `<3.16,>=3.10` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_anthropic-3.1.1-py3-none-any.whl` and `openinference_instrumentation_anthropic-3.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.1.1-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.2.0-py3-none-any.whl"
```

[PyPI · 3.1.1 · 2026-10-29](https://pypi.org/project/openinference-instrumentation-anthropic/3.1.1/#files) · [PyPI · 3.2.0 · 2026-10-29](https://pypi.org/project/openinference-instrumentation-anthropic/3.2.0/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `Python 3.15.0` as a boundary case. It satisfies the specifier in `openinference-instrumentation-anthropic 3.2.0` and falls outside the one in 3.1.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `openinference-instrumentation-anthropic 3.2.0` meet both `<3.15,>=3.10` and `<3.16,>=3.10`? Which constraint could block a rollback?
