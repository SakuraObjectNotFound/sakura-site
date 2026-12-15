---
title: "langchain-openai 1.1.11 · openai in the dependency manifest"
description: "In langchain-openai, openai went from “<3.0.0,>=2.20.0” in 1.1.10 to “<3.0.0,>=2.26.0” in 1.1.11. Find the seat in your lockfile, then check the new guest list."
pubDate: 2026-03-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-09", "source": "https://pypi.org/project/langchain-openai/1.1.11/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-openai 1.1.10 → 1.1.11，openai 的声明从「<3.0.0,>=2.20.0」变为「<3.0.0,>=2.26.0」。先在锁文件里找座位，再看新版的名单。"
updatedDate: 2026-12-12
---

## Comparing 1.1.10 with 1.1.11

Find `openai` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.1.10 and 1.1.11. A dependency can also arrive through another package.

| Release | Declaration for openai |
|---|---|
| 1.1.10 | `<3.0.0,>=2.20.0` |
| 1.1.11 | `<3.0.0,>=2.26.0` |

## Inspect both wheels

The comparison uses `langchain_openai-1.1.10-py3-none-any.whl` and `langchain_openai-1.1.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_openai-1.1.10-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.1.11-py3-none-any.whl"
```

[PyPI · 1.1.10 · 2026-02-17](https://pypi.org/project/langchain-openai/1.1.10/#files) · [PyPI · 1.1.11 · 2026-03-09](https://pypi.org/project/langchain-openai/1.1.11/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `openai 2.20.0` as a boundary case. It satisfies the specifier in `langchain-openai 1.1.10` and falls outside the one in 1.1.11. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openai` used with `langchain-openai 1.1.11` meet both `<3.0.0,>=2.20.0` and `<3.0.0,>=2.26.0`? Which constraint could block a rollback?
