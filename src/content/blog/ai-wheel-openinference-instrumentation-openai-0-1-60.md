---
title: "openinference-instrumentation-openai 0.1.60 · openinference-semantic-conventions in the dependency manifest"
description: "In openinference-instrumentation-openai, openinference-semantic-conventions went from “>=0.1.33” in 0.1.59 to “>=0.1.37” in 0.1.60. A direct requirement changed its tune. Ask the lockfile for its side."
pubDate: 2026-09-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-10", "source": "https://pypi.org/project/openinference-instrumentation-openai/0.1.60/#files", "publisher": "openinference-instrumentation-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "openinference-instrumentation-openai 0.1.59 → 0.1.60，openinference-semantic-conventions 的声明从「>=0.1.33」变为「>=0.1.37」。直接依赖改了口风，别忘了问问锁文件。"
updatedDate: 2026-12-12
---

## Comparing 0.1.59 with 0.1.60

Find `openinference-semantic-conventions` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.59 and 0.1.60. A dependency can also arrive through another package.

| Release | Declaration for openinference-semantic-conventions |
|---|---|
| 0.1.59 | `>=0.1.33` |
| 0.1.60 | `>=0.1.37` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_openai-0.1.59-py3-none-any.whl` and `openinference_instrumentation_openai-0.1.60-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.59-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.60-py3-none-any.whl"
```

[PyPI · 0.1.59 · 2026-09-09](https://pypi.org/project/openinference-instrumentation-openai/0.1.59/#files) · [PyPI · 0.1.60 · 2026-09-10](https://pypi.org/project/openinference-instrumentation-openai/0.1.60/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `openinference-semantic-conventions 0.1.33` as a boundary case. It satisfies the specifier in `openinference-instrumentation-openai 0.1.59` and falls outside the one in 0.1.60. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-semantic-conventions` used with `openinference-instrumentation-openai 0.1.60` meet both `>=0.1.33` and `>=0.1.37`? Which constraint could block a rollback?
