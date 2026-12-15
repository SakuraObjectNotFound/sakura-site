---
title: "openinference-instrumentation-langchain 0.1.89 · openinference-instrumentation in the dependency manifest"
description: "Check the shopping list before the installer starts swapping ingredients. In openinference-instrumentation-langchain, openinference-instrumentation went from “>=0.1.79” in 0.1.88 to “>=0.1.81” in 0.1.89."
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/openinference-instrumentation-langchain/0.1.89/#files", "publisher": "openinference-instrumentation-langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "升级前对一遍采购单，免得安装时现场换菜。openinference-instrumentation-langchain 0.1.88 → 0.1.89，openinference-instrumentation 的声明从「>=0.1.79」变为「>=0.1.81」。"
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

```shell
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.88-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.89-py3-none-any.whl"
```

[PyPI · 0.1.88 · 2026-11-19](https://pypi.org/project/openinference-instrumentation-langchain/0.1.88/#files) · [PyPI · 0.1.89 · 2026-11-20](https://pypi.org/project/openinference-instrumentation-langchain/0.1.89/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `openinference-instrumentation 0.1.79` as a boundary case. It satisfies the specifier in `openinference-instrumentation-langchain 0.1.88` and falls outside the one in 0.1.89. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-instrumentation` used with `openinference-instrumentation-langchain 0.1.89` meet both `>=0.1.79` and `>=0.1.81`? Which constraint could block a rollback?
