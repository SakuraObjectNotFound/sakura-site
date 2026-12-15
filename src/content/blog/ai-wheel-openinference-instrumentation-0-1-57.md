---
title: "openinference-instrumentation 0.1.57 · openinference-semantic-conventions in the dependency manifest"
description: "A direct requirement changed its tune. Ask the lockfile for its side. In openinference-instrumentation, openinference-semantic-conventions went from “>=0.1.30” in 0.1.56 to “>=0.1.31” in 0.1.57."
pubDate: 2026-08-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-07", "source": "https://pypi.org/project/openinference-instrumentation/0.1.57/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "直接依赖改了口风，别忘了问问锁文件。openinference-instrumentation 0.1.56 → 0.1.57，openinference-semantic-conventions 的声明从「>=0.1.30」变为「>=0.1.31」。"
updatedDate: 2026-12-12
---

## Comparing 0.1.56 with 0.1.57

Find `openinference-semantic-conventions` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.56 and 0.1.57. A dependency can also arrive through another package.

| Release | Declaration for openinference-semantic-conventions |
|---|---|
| 0.1.56 | `>=0.1.30` |
| 0.1.57 | `>=0.1.31` |

## Inspect both wheels

The comparison uses `openinference_instrumentation-0.1.56-py3-none-any.whl` and `openinference_instrumentation-0.1.57-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.56-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.57-py3-none-any.whl"
```

[PyPI · 0.1.56 · 2026-07-31](https://pypi.org/project/openinference-instrumentation/0.1.56/#files) · [PyPI · 0.1.57 · 2026-08-07](https://pypi.org/project/openinference-instrumentation/0.1.57/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

Try `openinference-semantic-conventions 0.1.30` as a boundary case. It satisfies the specifier in `openinference-instrumentation 0.1.56` and falls outside the one in 0.1.57. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-semantic-conventions` used with `openinference-instrumentation 0.1.57` meet both `>=0.1.30` and `>=0.1.31`? Which constraint could block a rollback?
