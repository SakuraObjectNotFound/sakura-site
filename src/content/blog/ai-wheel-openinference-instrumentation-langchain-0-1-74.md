---
title: "openinference-instrumentation-langchain 0.1.74 · openinference-instrumentation in the dependency manifest"
description: "In openinference-instrumentation-langchain, openinference-instrumentation went from “>=0.1.59” in 0.1.73 to “>=0.1.60” in 0.1.74. A package has friends of friends. Direct requirements tell just one layer of the story."
pubDate: 2026-09-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-04", "source": "https://pypi.org/project/openinference-instrumentation-langchain/0.1.74/#files", "publisher": "openinference-instrumentation-langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "openinference-instrumentation-langchain 0.1.73 → 0.1.74，openinference-instrumentation 的声明从「>=0.1.59」变为「>=0.1.60」。包管理器有自己的朋友圈，直接依赖只占一层。"
updatedDate: 2026-12-12
---

## Comparing 0.1.73 with 0.1.74

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.73 and 0.1.74. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 0.1.73 | `>=0.1.59` |
| 0.1.74 | `>=0.1.60` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_langchain-0.1.73-py3-none-any.whl` and `openinference_instrumentation_langchain-0.1.74-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.73-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.74-py3-none-any.whl"
```

[PyPI · 0.1.73 · 2026-08-28](https://pypi.org/project/openinference-instrumentation-langchain/0.1.73/#files) · [PyPI · 0.1.74 · 2026-09-04](https://pypi.org/project/openinference-instrumentation-langchain/0.1.74/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `openinference-instrumentation 0.1.59` as a boundary case. It satisfies the specifier in `openinference-instrumentation-langchain 0.1.73` and falls outside the one in 0.1.74. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-instrumentation` used with `openinference-instrumentation-langchain 0.1.74` meet both `>=0.1.59` and `>=0.1.60`? Which constraint could block a rollback?
