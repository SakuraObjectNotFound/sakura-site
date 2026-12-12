---
title: "semantic-kernel 1.48.0 · websockets in the dependency manifest"
description: "Compare the semantic-kernel manifests for 1.47.0 and 1.48.0 to see how websockets affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://pypi.org/project/semantic-kernel/1.48.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 semantic-kernel 1.47.0 与 1.48.0 的发行元数据，检查 websockets 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.47.0 with 1.48.0

Find `websockets` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.47.0 and 1.48.0. A dependency can also arrive through another package.

| Release | Declaration for websockets |
|---|---|
| 1.47.0 | `<17,>=13` |
| 1.48.0 | `<18,>=13` |

## Inspect both wheels

The comparison uses `semantic_kernel-1.47.0-py3-none-any.whl` and `semantic_kernel-1.48.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.47.0-py3-none-any.whl"
python inspect_ai_wheel.py "semantic_kernel-1.48.0-py3-none-any.whl"
```

[PyPI · 1.47.0 · 2026-11-05](https://pypi.org/project/semantic-kernel/1.47.0/#files) · [PyPI · 1.48.0 · 2026-12-08](https://pypi.org/project/semantic-kernel/1.48.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

Try `websockets 17` as a boundary case. It satisfies the specifier in `semantic-kernel 1.48.0` and falls outside the one in 1.47.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `websockets` used with `semantic-kernel 1.48.0` meet both `<17,>=13` and `<18,>=13`? Which constraint could block a rollback?
