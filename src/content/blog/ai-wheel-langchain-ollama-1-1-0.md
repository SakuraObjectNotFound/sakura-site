---
title: "langchain-ollama 1.1.0 · ollama in the dependency manifest"
description: "In langchain-ollama, ollama went from “<1.0.0,>=0.6.0” in 1.0.1 to “<1.0.0,>=0.6.1” in 1.1.0. Find the seat in your lockfile, then check the new guest list."
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/langchain-ollama/1.1.0/#files", "publisher": "langchain-ollama · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-ollama 1.0.1 → 1.1.0，ollama 的声明从「<1.0.0,>=0.6.0」变为「<1.0.0,>=0.6.1」。先在锁文件里找座位，再看新版的名单。"
updatedDate: 2026-12-12
---

## Comparing 1.0.1 with 1.1.0

Find `ollama` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.0.1 and 1.1.0. A dependency can also arrive through another package.

| Release | Declaration for ollama |
|---|---|
| 1.0.1 | `<1.0.0,>=0.6.0` |
| 1.1.0 | `<1.0.0,>=0.6.1` |

## Inspect both wheels

The comparison uses `langchain_ollama-1.0.1-py3-none-any.whl` and `langchain_ollama-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_ollama-1.0.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_ollama-1.1.0-py3-none-any.whl"
```

[PyPI · 1.0.1 · 2025-12-12](https://pypi.org/project/langchain-ollama/1.0.1/#files) · [PyPI · 1.1.0 · 2026-04-07](https://pypi.org/project/langchain-ollama/1.1.0/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `ollama 0.6.0` as a boundary case. It satisfies the specifier in `langchain-ollama 1.0.1` and falls outside the one in 1.1.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `ollama` used with `langchain-ollama 1.1.0` meet both `<1.0.0,>=0.6.0` and `<1.0.0,>=0.6.1`? Which constraint could block a rollback?
