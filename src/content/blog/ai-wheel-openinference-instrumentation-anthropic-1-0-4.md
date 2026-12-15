---
title: "openinference-instrumentation-anthropic 1.0.4 · openinference-instrumentation in the dependency manifest"
description: "Recognise the name? Read the fine print beside it too. In openinference-instrumentation-anthropic, openinference-instrumentation went from “>=0.1.49” in 1.0.3 to “>=0.1.50” in 1.0.4."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/1.0.4/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "名字眼熟也得看小字，版本条件就藏在后面。openinference-instrumentation-anthropic 1.0.3 → 1.0.4，openinference-instrumentation 的声明从「>=0.1.49」变为「>=0.1.50」。"
updatedDate: 2026-12-12
---

## Comparing 1.0.3 with 1.0.4

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.0.3 and 1.0.4. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 1.0.3 | `>=0.1.49` |
| 1.0.4 | `>=0.1.50` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_anthropic-1.0.3-py3-none-any.whl` and `openinference_instrumentation_anthropic-1.0.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.0.3-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.0.4-py3-none-any.whl"
```

[PyPI · 1.0.3 · 2026-05-11](https://pypi.org/project/openinference-instrumentation-anthropic/1.0.3/#files) · [PyPI · 1.0.4 · 2026-05-14](https://pypi.org/project/openinference-instrumentation-anthropic/1.0.4/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `openinference-instrumentation 0.1.49` as a boundary case. It satisfies the specifier in `openinference-instrumentation-anthropic 1.0.3` and falls outside the one in 1.0.4. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-instrumentation` used with `openinference-instrumentation-anthropic 1.0.4` meet both `>=0.1.49` and `>=0.1.50`? Which constraint could block a rollback?
