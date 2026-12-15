---
title: "openinference-instrumentation-anthropic 3.3.8 · openinference-instrumentation in the dependency manifest"
description: "Find the seat in your lockfile, then check the new guest list. In openinference-instrumentation-anthropic, openinference-instrumentation went from “>=0.1.79” in 3.3.7 to “>=0.1.81” in 3.3.8."
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/3.3.8/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "先在锁文件里找座位，再看新版的名单。openinference-instrumentation-anthropic 3.3.7 → 3.3.8，openinference-instrumentation 的声明从「>=0.1.79」变为「>=0.1.81」。"
updatedDate: 2026-12-12
---

## Comparing 3.3.7 with 3.3.8

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.3.7 and 3.3.8. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 3.3.7 | `>=0.1.79` |
| 3.3.8 | `>=0.1.81` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_anthropic-3.3.7-py3-none-any.whl` and `openinference_instrumentation_anthropic-3.3.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.3.7-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.3.8-py3-none-any.whl"
```

[PyPI · 3.3.7 · 2026-11-19](https://pypi.org/project/openinference-instrumentation-anthropic/3.3.7/#files) · [PyPI · 3.3.8 · 2026-11-20](https://pypi.org/project/openinference-instrumentation-anthropic/3.3.8/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `openinference-instrumentation 0.1.79` as a boundary case. It satisfies the specifier in `openinference-instrumentation-anthropic 3.3.7` and falls outside the one in 3.3.8. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-instrumentation` used with `openinference-instrumentation-anthropic 3.3.8` meet both `>=0.1.79` and `>=0.1.81`? Which constraint could block a rollback?
