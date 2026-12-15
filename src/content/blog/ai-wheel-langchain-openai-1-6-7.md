---
title: "langchain-openai 1.6.7 · langchain-core in the dependency manifest"
description: "In langchain-openai, langchain-core went from “<2.0.0,>=1.6.4” in 1.6.6 to “<2.0.0,>=1.6.6” in 1.6.7. Recognise the name? Read the fine print beside it too."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/langchain-openai/1.6.7/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-openai 1.6.6 → 1.6.7，langchain-core 的声明从「<2.0.0,>=1.6.4」变为「<2.0.0,>=1.6.6」。名字眼熟也得看小字，版本条件就藏在后面。"
updatedDate: 2026-12-12
---

## Comparing 1.6.6 with 1.6.7

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.6.6 and 1.6.7. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.6.6 | `<2.0.0,>=1.6.4` |
| 1.6.7 | `<2.0.0,>=1.6.6` |

## Inspect both wheels

The comparison uses `langchain_openai-1.6.6-py3-none-any.whl` and `langchain_openai-1.6.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_openai-1.6.6-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.6.7-py3-none-any.whl"
```

[PyPI · 1.6.6 · 2026-09-24](https://pypi.org/project/langchain-openai/1.6.6/#files) · [PyPI · 1.6.7 · 2026-09-30](https://pypi.org/project/langchain-openai/1.6.7/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `langchain-core 1.6.4` as a boundary case. It satisfies the specifier in `langchain-openai 1.6.6` and falls outside the one in 1.6.7. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-openai 1.6.7` meet both `<2.0.0,>=1.6.4` and `<2.0.0,>=1.6.6`? Which constraint could block a rollback?
