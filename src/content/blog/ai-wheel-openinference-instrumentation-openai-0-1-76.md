---
title: "openinference-instrumentation-openai 0.1.76 · openinference-instrumentation in the dependency manifest"
description: "Compare the openinference-instrumentation-openai manifests for 0.1.75 and 0.1.76 to see how openinference-instrumentation affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/openinference-instrumentation-openai/0.1.76/#files", "publisher": "openinference-instrumentation-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-openai 0.1.75 与 0.1.76 的发行元数据，检查 openinference-instrumentation 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.75 with 0.1.76

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.75 and 0.1.76. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 0.1.75 | `>=0.1.79` |
| 0.1.76 | `>=0.1.81` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_openai-0.1.75-py3-none-any.whl` and `openinference_instrumentation_openai-0.1.76-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.75-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_openai-0.1.76-py3-none-any.whl"
```

[PyPI · 0.1.75 · 2026-11-19](https://pypi.org/project/openinference-instrumentation-openai/0.1.75/#files) · [PyPI · 0.1.76 · 2026-11-20](https://pypi.org/project/openinference-instrumentation-openai/0.1.76/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `openinference-instrumentation 0.1.79` as a boundary case. It satisfies the specifier in `openinference-instrumentation-openai 0.1.75` and falls outside the one in 0.1.76. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-instrumentation` used with `openinference-instrumentation-openai 0.1.76` meet both `>=0.1.79` and `>=0.1.81`? Which constraint could block a rollback?
