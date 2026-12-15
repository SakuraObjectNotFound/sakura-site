---
title: "openinference-instrumentation 0.1.53 · the Python installation requirement"
description: "In openinference-instrumentation, Requires-Python went from “<3.15,>=3.9” in 0.1.52 to “<3.15,>=3.10” in 0.1.53. Your laptop says yes, CI shakes its head. Ask both interpreters for ID."
pubDate: 2026-06-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-02", "source": "https://pypi.org/project/openinference-instrumentation/0.1.53/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "openinference-instrumentation 0.1.52 → 0.1.53，Requires-Python 的声明从「<3.15,>=3.9」变为「<3.15,>=3.10」。本地说能装，CI 摇摇头。先让两边的 Python 报个版本。"
updatedDate: 2026-12-12
---

## Comparing 0.1.52 with 0.1.53

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.1.52 | `<3.15,>=3.9` |
| 0.1.53 | `<3.15,>=3.10` |

## Inspect both wheels

The comparison uses `openinference_instrumentation-0.1.52-py3-none-any.whl` and `openinference_instrumentation-0.1.53-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.52-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.53-py3-none-any.whl"
```

[PyPI · 0.1.52 · 2026-05-22](https://pypi.org/project/openinference-instrumentation/0.1.52/#files) · [PyPI · 0.1.53 · 2026-06-02](https://pypi.org/project/openinference-instrumentation/0.1.53/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `openinference-instrumentation 0.1.52` and falls outside the one in 0.1.53. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `openinference-instrumentation 0.1.53` meet both `<3.15,>=3.9` and `<3.15,>=3.10`? Which constraint could block a rollback?
