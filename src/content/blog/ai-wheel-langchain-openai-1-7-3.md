---
title: "langchain-openai 1.7.3 · openai in the dependency manifest"
description: "A direct requirement changed its tune. Ask the lockfile for its side. In langchain-openai, openai went from “<4.0.0,>=2.45.0” in 1.7.2 to “>=2.45.0” in 1.7.3."
pubDate: 2026-10-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-26", "source": "https://pypi.org/project/langchain-openai/1.7.3/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "直接依赖改了口风，别忘了问问锁文件。langchain-openai 1.7.2 → 1.7.3，openai 的声明从「<4.0.0,>=2.45.0」变为「>=2.45.0」。"
updatedDate: 2026-12-12
---

## Comparing 1.7.2 with 1.7.3

Find `openai` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.7.2 and 1.7.3. A dependency can also arrive through another package.

| Release | Declaration for openai |
|---|---|
| 1.7.2 | `<4.0.0,>=2.45.0` |
| 1.7.3 | `>=2.45.0` |

## Inspect both wheels

The comparison uses `langchain_openai-1.7.2-py3-none-any.whl` and `langchain_openai-1.7.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_openai-1.7.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.7.3-py3-none-any.whl"
```

[PyPI · 1.7.2 · 2026-10-14](https://pypi.org/project/langchain-openai/1.7.2/#files) · [PyPI · 1.7.3 · 2026-10-26](https://pypi.org/project/langchain-openai/1.7.3/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `openai 4.0.0` as a boundary case. It satisfies the specifier in `langchain-openai 1.7.3` and falls outside the one in 1.7.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openai` used with `langchain-openai 1.7.3` meet both `<4.0.0,>=2.45.0` and `>=2.45.0`? Which constraint could block a rollback?
