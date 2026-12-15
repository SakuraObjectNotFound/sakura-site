---
title: "pymupdf4llm 2.1 · pymupdf in the dependency manifest"
description: "Roll call for dependencies. Which version is sitting in the lockfile? In pymupdf4llm, pymupdf went from “no direct entry” in 2.0 to “==2.1” in 2.1."
pubDate: 2026-11-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-02", "source": "https://pypi.org/project/pymupdf4llm/2.1/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "依赖名单重新点名，锁文件里坐着哪一版？pymupdf4llm 2.0 → 2.1，pymupdf 的声明从「未列入直接依赖」变为「==2.1」。"
updatedDate: 2026-12-12
---

## Comparing 2.0 with 2.1

Find `pymupdf` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.0 and 2.1. A dependency can also arrive through another package.

| Release | Declaration for pymupdf |
|---|---|
| 2.0 | not listed directly |
| 2.1 | `==2.1` |

## Inspect both wheels

The comparison uses `pymupdf4llm-2.0-py3-none-any.whl` and `pymupdf4llm-2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pymupdf4llm-2.0-py3-none-any.whl"
python inspect_ai_wheel.py "pymupdf4llm-2.1-py3-none-any.whl"
```

[PyPI · 2.0 · 2026-10-19](https://pypi.org/project/pymupdf4llm/2.0/#files) · [PyPI · 2.1 · 2026-11-02](https://pypi.org/project/pymupdf4llm/2.1/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

`pymupdf4llm 2.1` lists `pymupdf` as a direct dependency. I would check the 2.0 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `pymupdf4llm 2.1`, which package in your environment sets the tightest constraint on `pymupdf`? What version would the resolver pick after the upgrade?
