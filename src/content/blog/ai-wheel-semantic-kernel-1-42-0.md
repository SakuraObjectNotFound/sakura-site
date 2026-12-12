---
title: "semantic-kernel 1.42.0 · pydantic in the dependency manifest"
description: "Compare the semantic-kernel manifests for 1.41.3 and 1.42.0 to see how pydantic affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/semantic-kernel/1.42.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 semantic-kernel 1.41.3 与 1.42.0 的发行元数据，检查 pydantic 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.41.3 with 1.42.0

Find `pydantic` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.41.3 and 1.42.0. A dependency can also arrive through another package.

| Release | Declaration for pydantic |
|---|---|
| 1.41.3 | `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0` |
| 1.42.0 | `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.14,>=2.0` |

## Inspect both wheels

The comparison uses `semantic_kernel-1.41.3-py3-none-any.whl` and `semantic_kernel-1.42.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.41.3-py3-none-any.whl"
python inspect_ai_wheel.py "semantic_kernel-1.42.0-py3-none-any.whl"
```

[PyPI · 1.41.3 · 2026-04-28](https://pypi.org/project/semantic-kernel/1.41.3/#files) · [PyPI · 1.42.0 · 2026-05-14](https://pypi.org/project/semantic-kernel/1.42.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `pydantic 2.13` as a boundary case. It satisfies the specifier in `semantic-kernel 1.42.0` and falls outside the one in 1.41.3. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `pydantic` used with `semantic-kernel 1.42.0` meet both `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0` and `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.14,>=2.0`? Which constraint could block a rollback?
