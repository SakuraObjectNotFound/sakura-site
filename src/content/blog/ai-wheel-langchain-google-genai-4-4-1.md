---
title: "langchain-google-genai 4.4.1 · langchain-core in the dependency manifest"
description: "Roll call for dependencies. Which version is sitting in the lockfile? In langchain-google-genai, langchain-core went from “<2.0.0,>=1.6.1” in 4.4.0 to “<2.0.0,>=1.6.9” in 4.4.1."
pubDate: 2026-10-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-10", "source": "https://pypi.org/project/langchain-google-genai/4.4.1/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "依赖名单重新点名，锁文件里坐着哪一版？langchain-google-genai 4.4.0 → 4.4.1，langchain-core 的声明从「<2.0.0,>=1.6.1」变为「<2.0.0,>=1.6.9」。"
updatedDate: 2026-12-12
---

## Comparing 4.4.0 with 4.4.1

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.4.0 and 4.4.1. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 4.4.0 | `<2.0.0,>=1.6.1` |
| 4.4.1 | `<2.0.0,>=1.6.9` |

## Inspect both wheels

The comparison uses `langchain_google_genai-4.4.0-py3-none-any.whl` and `langchain_google_genai-4.4.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.4.0-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_google_genai-4.4.1-py3-none-any.whl"
```

[PyPI · 4.4.0 · 2026-09-01](https://pypi.org/project/langchain-google-genai/4.4.0/#files) · [PyPI · 4.4.1 · 2026-10-10](https://pypi.org/project/langchain-google-genai/4.4.1/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `langchain-core 1.6.1` as a boundary case. It satisfies the specifier in `langchain-google-genai 4.4.0` and falls outside the one in 4.4.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-google-genai 4.4.1` meet both `<2.0.0,>=1.6.1` and `<2.0.0,>=1.6.9`? Which constraint could block a rollback?
