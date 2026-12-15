---
title: "langchain-google-genai 4.2.2 · google-genai in the dependency manifest"
description: "Lay both ingredient labels flat and spot the substitution. In langchain-google-genai, google-genai went from “<2.0.0,>=1.56.0” in 4.2.1 to “<2.0.0,>=1.65.0” in 4.2.2."
pubDate: 2026-04-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-15", "source": "https://pypi.org/project/langchain-google-genai/4.2.2/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "两张配料表摊开，找出那味变了的料。langchain-google-genai 4.2.1 → 4.2.2，google-genai 的声明从「<2.0.0,>=1.56.0」变为「<2.0.0,>=1.65.0」。"
updatedDate: 2026-12-12
---

## Comparing 4.2.1 with 4.2.2

Find `google-genai` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.2.1 and 4.2.2. A dependency can also arrive through another package.

| Release | Declaration for google-genai |
|---|---|
| 4.2.1 | `<2.0.0,>=1.56.0` |
| 4.2.2 | `<2.0.0,>=1.65.0` |

## Inspect both wheels

The comparison uses `langchain_google_genai-4.2.1-py3-none-any.whl` and `langchain_google_genai-4.2.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.2.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_google_genai-4.2.2-py3-none-any.whl"
```

[PyPI · 4.2.1 · 2026-02-19](https://pypi.org/project/langchain-google-genai/4.2.1/#files) · [PyPI · 4.2.2 · 2026-04-15](https://pypi.org/project/langchain-google-genai/4.2.2/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `google-genai 1.56.0` as a boundary case. It satisfies the specifier in `langchain-google-genai 4.2.1` and falls outside the one in 4.2.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `google-genai` used with `langchain-google-genai 4.2.2` meet both `<2.0.0,>=1.56.0` and `<2.0.0,>=1.65.0`? Which constraint could block a rollback?
