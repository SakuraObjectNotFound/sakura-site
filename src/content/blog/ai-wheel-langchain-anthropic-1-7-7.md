---
title: "langchain-anthropic 1.7.7 · pydantic in the dependency manifest"
description: "Compare the langchain-anthropic manifests for 1.7.6 and 1.7.7 to see how pydantic affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-27", "source": "https://pypi.org/project/langchain-anthropic/1.7.7/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-anthropic 1.7.6 与 1.7.7 的发行元数据，检查 pydantic 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.7.6 with 1.7.7

Find `pydantic` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.7.6 and 1.7.7. A dependency can also arrive through another package.

| Release | Declaration for pydantic |
|---|---|
| 1.7.6 | `<3.0.0,>=2.7.4` |
| 1.7.7 | `>=2.7.4` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.7.6-py3-none-any.whl` and `langchain_anthropic-1.7.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.7.6-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.7.7-py3-none-any.whl"
```

[PyPI · 1.7.6 · 2026-10-12](https://pypi.org/project/langchain-anthropic/1.7.6/#files) · [PyPI · 1.7.7 · 2026-10-27](https://pypi.org/project/langchain-anthropic/1.7.7/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `pydantic 3.0.0` as a boundary case. It satisfies the specifier in `langchain-anthropic 1.7.7` and falls outside the one in 1.7.6. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `pydantic` used with `langchain-anthropic 1.7.7` meet both `<3.0.0,>=2.7.4` and `>=2.7.4`? Which constraint could block a rollback?
