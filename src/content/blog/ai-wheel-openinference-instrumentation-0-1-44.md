---
title: "openinference-instrumentation 0.1.44 · openinference-semantic-conventions in the dependency manifest"
description: "Who invited it into the environment? Start with the wheel’s guest list. In openinference-instrumentation, openinference-semantic-conventions went from “>=0.1.17” in 0.1.43 to “>=0.1.26” in 0.1.44."
pubDate: 2026-02-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-01", "source": "https://pypi.org/project/openinference-instrumentation/0.1.44/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "谁把它带进环境的？先翻发行包的直接依赖。openinference-instrumentation 0.1.43 → 0.1.44，openinference-semantic-conventions 的声明从「>=0.1.17」变为「>=0.1.26」。"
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

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.43-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.44-py3-none-any.whl"
```

[PyPI · 0.1.43 · 2026-01-26](https://pypi.org/project/openinference-instrumentation/0.1.43/#files) · [PyPI · 0.1.44 · 2026-02-01](https://pypi.org/project/openinference-instrumentation/0.1.44/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

Try `openinference-semantic-conventions 0.1.17` as a boundary case. It satisfies the specifier in `openinference-instrumentation 0.1.43` and falls outside the one in 0.1.44. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-semantic-conventions` used with `openinference-instrumentation 0.1.44` meet both `>=0.1.17` and `>=0.1.26`? Which constraint could block a rollback?
