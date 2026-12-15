---
title: "langchain-anthropic 1.7.12 · langchain-core in the dependency manifest"
description: "An environment is a group photo. Direct dependencies are just the front row. In langchain-anthropic, langchain-core went from “<2.0.0,>=1.8.2” in 1.7.11 to “<2.0.0,>=1.8.4” in 1.7.12."
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://pypi.org/project/langchain-anthropic/1.7.12/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "装好的环境像张合影，直接依赖只是前排。langchain-anthropic 1.7.11 → 1.7.12，langchain-core 的声明从「<2.0.0,>=1.8.2」变为「<2.0.0,>=1.8.4」。"
updatedDate: 2026-12-12
---

## Comparing 1.7.11 with 1.7.12

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.7.11 and 1.7.12. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.7.11 | `<2.0.0,>=1.8.2` |
| 1.7.12 | `<2.0.0,>=1.8.4` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.7.11-py3-none-any.whl` and `langchain_anthropic-1.7.12-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.7.11-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.7.12-py3-none-any.whl"
```

[PyPI · 1.7.11 · 2026-11-18](https://pypi.org/project/langchain-anthropic/1.7.11/#files) · [PyPI · 1.7.12 · 2026-11-19](https://pypi.org/project/langchain-anthropic/1.7.12/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `langchain-core 1.8.2` as a boundary case. It satisfies the specifier in `langchain-anthropic 1.7.11` and falls outside the one in 1.7.12. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-anthropic 1.7.12` meet both `<2.0.0,>=1.8.2` and `<2.0.0,>=1.8.4`? Which constraint could block a rollback?
