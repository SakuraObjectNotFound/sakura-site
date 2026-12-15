---
title: "langgraph-sdk 0.4.3 · websockets in the dependency manifest"
description: "A package has friends of friends. Direct requirements tell just one layer of the story. In langgraph-sdk, websockets went from “<16,>=14” in 0.4.2 to “<17,>=14” in 0.4.3."
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://pypi.org/project/langgraph-sdk/0.4.3/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "包管理器有自己的朋友圈，直接依赖只占一层。langgraph-sdk 0.4.2 → 0.4.3，websockets 的声明从「<16,>=14」变为「<17,>=14」。"
updatedDate: 2026-12-12
---

## Comparing 0.4.2 with 0.4.3

Find `websockets` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.4.2 and 0.4.3. A dependency can also arrive through another package.

| Release | Declaration for websockets |
|---|---|
| 0.4.2 | `<16,>=14` |
| 0.4.3 | `<17,>=14` |

## Inspect both wheels

The comparison uses `langgraph_sdk-0.4.2-py3-none-any.whl` and `langgraph_sdk-0.4.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.4.2-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_sdk-0.4.3-py3-none-any.whl"
```

[PyPI · 0.4.2 · 2026-06-01](https://pypi.org/project/langgraph-sdk/0.4.2/#files) · [PyPI · 0.4.3 · 2026-08-19](https://pypi.org/project/langgraph-sdk/0.4.3/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

Try `websockets 16` as a boundary case. It satisfies the specifier in `langgraph-sdk 0.4.3` and falls outside the one in 0.4.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `websockets` used with `langgraph-sdk 0.4.3` meet both `<16,>=14` and `<17,>=14`? Which constraint could block a rollback?
