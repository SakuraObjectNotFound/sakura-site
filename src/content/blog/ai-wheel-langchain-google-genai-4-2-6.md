---
title: "langchain-google-genai 4.2.6 · langchain-core in the dependency manifest"
description: "Check the shopping list before the installer starts swapping ingredients. In langchain-google-genai, langchain-core went from “<2.0.0,>=1.3.2” in 4.2.5 to “<2.0.0,>=1.4.7” in 4.2.6."
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://pypi.org/project/langchain-google-genai/4.2.6/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "升级前对一遍采购单，免得安装时现场换菜。langchain-google-genai 4.2.5 → 4.2.6，langchain-core 的声明从「<2.0.0,>=1.3.2」变为「<2.0.0,>=1.4.7」。"
updatedDate: 2026-12-12
---

## Comparing 4.2.5 with 4.2.6

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.2.5 and 4.2.6. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 4.2.5 | `<2.0.0,>=1.3.2` |
| 4.2.6 | `<2.0.0,>=1.4.7` |

## Inspect both wheels

The comparison uses `langchain_google_genai-4.2.5-py3-none-any.whl` and `langchain_google_genai-4.2.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.2.5-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_google_genai-4.2.6-py3-none-any.whl"
```

[PyPI · 4.2.5 · 2026-06-10](https://pypi.org/project/langchain-google-genai/4.2.5/#files) · [PyPI · 4.2.6 · 2026-06-26](https://pypi.org/project/langchain-google-genai/4.2.6/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

Try `langchain-core 1.3.2` as a boundary case. It satisfies the specifier in `langchain-google-genai 4.2.5` and falls outside the one in 4.2.6. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-google-genai 4.2.6` meet both `<2.0.0,>=1.3.2` and `<2.0.0,>=1.4.7`? Which constraint could block a rollback?
