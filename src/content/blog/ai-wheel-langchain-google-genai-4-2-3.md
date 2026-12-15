---
title: "langchain-google-genai 4.2.3 · langchain-core in the dependency manifest"
description: "Find the seat in your lockfile, then check the new guest list. In langchain-google-genai, langchain-core went from “<2.0.0,>=1.2.29” in 4.2.2 to “<2.0.0,>=1.3.2” in 4.2.3."
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://pypi.org/project/langchain-google-genai/4.2.3/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "先在锁文件里找座位，再看新版的名单。langchain-google-genai 4.2.2 → 4.2.3，langchain-core 的声明从「<2.0.0,>=1.2.29」变为「<2.0.0,>=1.3.2」。"
updatedDate: 2026-12-12
---

## Comparing 4.2.2 with 4.2.3

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.2.2 and 4.2.3. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 4.2.2 | `<2.0.0,>=1.2.29` |
| 4.2.3 | `<2.0.0,>=1.3.2` |

## Inspect both wheels

The comparison uses `langchain_google_genai-4.2.2-py3-none-any.whl` and `langchain_google_genai-4.2.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.2.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_google_genai-4.2.3-py3-none-any.whl"
```

[PyPI · 4.2.2 · 2026-04-15](https://pypi.org/project/langchain-google-genai/4.2.2/#files) · [PyPI · 4.2.3 · 2026-05-21](https://pypi.org/project/langchain-google-genai/4.2.3/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `langchain-core 1.2.29` as a boundary case. It satisfies the specifier in `langchain-google-genai 4.2.2` and falls outside the one in 4.2.3. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-google-genai 4.2.3` meet both `<2.0.0,>=1.2.29` and `<2.0.0,>=1.3.2`? Which constraint could block a rollback?
