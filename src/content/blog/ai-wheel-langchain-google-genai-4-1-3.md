---
title: "langchain-google-genai 4.1.3 · langchain-core in the dependency manifest"
description: "Recognise the name? Read the fine print beside it too. In langchain-google-genai, langchain-core went from “<2.0.0,>=1.2.2” in 4.1.2 to “<2.0.0,>=1.2.5” in 4.1.3."
pubDate: 2026-01-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-05", "source": "https://pypi.org/project/langchain-google-genai/4.1.3/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "名字眼熟也得看小字，版本条件就藏在后面。langchain-google-genai 4.1.2 → 4.1.3，langchain-core 的声明从「<2.0.0,>=1.2.2」变为「<2.0.0,>=1.2.5」。"
updatedDate: 2026-12-12
---

## Comparing 4.1.2 with 4.1.3

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.1.2 and 4.1.3. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 4.1.2 | `<2.0.0,>=1.2.2` |
| 4.1.3 | `<2.0.0,>=1.2.5` |

## Inspect both wheels

The comparison uses `langchain_google_genai-4.1.2-py3-none-any.whl` and `langchain_google_genai-4.1.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.1.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_google_genai-4.1.3-py3-none-any.whl"
```

[PyPI · 4.1.2 · 2025-12-19](https://pypi.org/project/langchain-google-genai/4.1.2/#files) · [PyPI · 4.1.3 · 2026-01-05](https://pypi.org/project/langchain-google-genai/4.1.3/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

Try `langchain-core 1.2.2` as a boundary case. It satisfies the specifier in `langchain-google-genai 4.1.2` and falls outside the one in 4.1.3. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-google-genai 4.1.3` meet both `<2.0.0,>=1.2.2` and `<2.0.0,>=1.2.5`? Which constraint could block a rollback?
