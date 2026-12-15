---
title: "langchain-text-splitters 1.1.1 · langchain-core in the dependency manifest"
description: "Roll call for dependencies. Which version is sitting in the lockfile? In langchain-text-splitters, langchain-core went from “<2.0.0,>=1.2.0” in 1.1.0 to “<2.0.0,>=1.2.13” in 1.1.1."
pubDate: 2026-02-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-18", "source": "https://pypi.org/project/langchain-text-splitters/1.1.1/#files", "publisher": "langchain-text-splitters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "依赖名单重新点名，锁文件里坐着哪一版？langchain-text-splitters 1.1.0 → 1.1.1，langchain-core 的声明从「<2.0.0,>=1.2.0」变为「<2.0.0,>=1.2.13」。"
updatedDate: 2026-12-12
---

## Comparing 1.1.0 with 1.1.1

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.1.0 and 1.1.1. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.1.0 | `<2.0.0,>=1.2.0` |
| 1.1.1 | `<2.0.0,>=1.2.13` |

## Inspect both wheels

The comparison uses `langchain_text_splitters-1.1.0-py3-none-any.whl` and `langchain_text_splitters-1.1.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_text_splitters-1.1.0-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_text_splitters-1.1.1-py3-none-any.whl"
```

[PyPI · 1.1.0 · 2025-12-14](https://pypi.org/project/langchain-text-splitters/1.1.0/#files) · [PyPI · 1.1.1 · 2026-02-18](https://pypi.org/project/langchain-text-splitters/1.1.1/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

Try `langchain-core 1.2.0` as a boundary case. It satisfies the specifier in `langchain-text-splitters 1.1.0` and falls outside the one in 1.1.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-text-splitters 1.1.1` meet both `<2.0.0,>=1.2.0` and `<2.0.0,>=1.2.13`? Which constraint could block a rollback?
