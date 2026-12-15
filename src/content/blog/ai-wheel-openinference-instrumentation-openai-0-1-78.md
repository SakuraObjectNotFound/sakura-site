---
title: "openinference-instrumentation-openai 0.1.78 · openinference-instrumentation in the dependency manifest"
description: "In openinference-instrumentation-openai, openinference-instrumentation went from “>=0.1.82” in 0.1.77 to “>=0.1.83” in 0.1.78. Find the seat in your lockfile, then check the new guest list."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/openinference-instrumentation-openai/0.1.78/#files", "publisher": "openinference-instrumentation-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "openinference-instrumentation-openai 0.1.77 → 0.1.78，openinference-instrumentation 的声明从「>=0.1.82」变为「>=0.1.83」。先在锁文件里找座位，再看新版的名单。"
updatedDate: 2026-12-12
---

## Comparing 0.1.77 with 0.1.78

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.77 and 0.1.78. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 0.1.77 | `>=0.1.82` |
| 0.1.78 | `>=0.1.83` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_openai-0.1.77-py3-none-any.whl` and `openinference_instrumentation_openai-0.1.78-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.77-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.78-py3-none-any.whl"
```

[PyPI · 0.1.77 · 2026-11-21](https://pypi.org/project/openinference-instrumentation-openai/0.1.77/#files) · [PyPI · 0.1.78 · 2026-12-03](https://pypi.org/project/openinference-instrumentation-openai/0.1.78/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

Try `openinference-instrumentation 0.1.82` as a boundary case. It satisfies the specifier in `openinference-instrumentation-openai 0.1.77` and falls outside the one in 0.1.78. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-instrumentation` used with `openinference-instrumentation-openai 0.1.78` meet both `>=0.1.82` and `>=0.1.83`? Which constraint could block a rollback?
