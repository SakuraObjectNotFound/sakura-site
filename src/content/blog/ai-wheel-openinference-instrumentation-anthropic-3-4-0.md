---
title: "openinference-instrumentation-anthropic 3.4.0 · openinference-instrumentation in the dependency manifest"
description: "Lay both ingredient labels flat and spot the substitution. In openinference-instrumentation-anthropic, openinference-instrumentation went from “>=0.1.82” in 3.3.9 to “>=0.1.83” in 3.4.0."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/3.4.0/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "两张配料表摊开，找出那味变了的料。openinference-instrumentation-anthropic 3.3.9 → 3.4.0，openinference-instrumentation 的声明从「>=0.1.82」变为「>=0.1.83」。"
updatedDate: 2026-12-12
---

## Comparing 3.3.9 with 3.4.0

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.3.9 and 3.4.0. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 3.3.9 | `>=0.1.82` |
| 3.4.0 | `>=0.1.83` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_anthropic-3.3.9-py3-none-any.whl` and `openinference_instrumentation_anthropic-3.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.3.9-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.4.0-py3-none-any.whl"
```

[PyPI · 3.3.9 · 2026-11-21](https://pypi.org/project/openinference-instrumentation-anthropic/3.3.9/#files) · [PyPI · 3.4.0 · 2026-12-03](https://pypi.org/project/openinference-instrumentation-anthropic/3.4.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

Try `openinference-instrumentation 0.1.82` as a boundary case. It satisfies the specifier in `openinference-instrumentation-anthropic 3.3.9` and falls outside the one in 3.4.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-instrumentation` used with `openinference-instrumentation-anthropic 3.4.0` meet both `>=0.1.82` and `>=0.1.83`? Which constraint could block a rollback?
