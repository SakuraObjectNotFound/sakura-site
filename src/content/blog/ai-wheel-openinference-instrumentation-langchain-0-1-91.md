---
title: "openinference-instrumentation-langchain 0.1.91 · openinference-instrumentation in the dependency manifest"
description: "Who invited it into the environment? Start with the wheel’s guest list. In openinference-instrumentation-langchain, openinference-instrumentation went from “>=0.1.82” in 0.1.90 to “>=0.1.83” in 0.1.91."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/openinference-instrumentation-langchain/0.1.91/#files", "publisher": "openinference-instrumentation-langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "谁把它带进环境的？先翻发行包的直接依赖。openinference-instrumentation-langchain 0.1.90 → 0.1.91，openinference-instrumentation 的声明从「>=0.1.82」变为「>=0.1.83」。"
updatedDate: 2026-12-12
---

## Comparing 0.1.90 with 0.1.91

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.90 and 0.1.91. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 0.1.90 | `>=0.1.82` |
| 0.1.91 | `>=0.1.83` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_langchain-0.1.90-py3-none-any.whl` and `openinference_instrumentation_langchain-0.1.91-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.90-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.91-py3-none-any.whl"
```

[PyPI · 0.1.90 · 2026-11-21](https://pypi.org/project/openinference-instrumentation-langchain/0.1.90/#files) · [PyPI · 0.1.91 · 2026-12-03](https://pypi.org/project/openinference-instrumentation-langchain/0.1.91/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

Try `openinference-instrumentation 0.1.82` as a boundary case. It satisfies the specifier in `openinference-instrumentation-langchain 0.1.90` and falls outside the one in 0.1.91. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-instrumentation` used with `openinference-instrumentation-langchain 0.1.91` meet both `>=0.1.82` and `>=0.1.83`? Which constraint could block a rollback?
