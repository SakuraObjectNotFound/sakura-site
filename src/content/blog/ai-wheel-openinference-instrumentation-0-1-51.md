---
title: "openinference-instrumentation 0.1.51 · wrapt in the dependency manifest"
description: "Compare the openinference-instrumentation manifests for 0.1.50 and 0.1.51 to see how wrapt affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/openinference-instrumentation/0.1.51/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation 0.1.50 与 0.1.51 的发行元数据，检查 wrapt 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.50 with 0.1.51

Find `wrapt` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.50 and 0.1.51. A dependency can also arrive through another package.

| Release | Declaration for wrapt |
|---|---|
| 0.1.50 | `<2,>=1.14.0` |
| 0.1.51 | `<3,>=1.14.0` |

## Inspect both wheels

The comparison uses `openinference_instrumentation-0.1.50-py3-none-any.whl` and `openinference_instrumentation-0.1.51-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.50-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.51-py3-none-any.whl"
```

[PyPI · 0.1.50 · 2026-05-11](https://pypi.org/project/openinference-instrumentation/0.1.50/#files) · [PyPI · 0.1.51 · 2026-05-14](https://pypi.org/project/openinference-instrumentation/0.1.51/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `wrapt 2` as a boundary case. It satisfies the specifier in `openinference-instrumentation 0.1.51` and falls outside the one in 0.1.50. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `wrapt` used with `openinference-instrumentation 0.1.51` meet both `<2,>=1.14.0` and `<3,>=1.14.0`? Which constraint could block a rollback?
