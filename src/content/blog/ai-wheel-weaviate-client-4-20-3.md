---
title: "weaviate-client 4.20.3 · authlib in the dependency manifest"
description: "In weaviate-client, authlib went from “<2.0.0,>=1.6.5” in 4.20.2 to “<2.0.0,>=1.6.7” in 4.20.3. Ask the wheel who’s invited and the lockfile who actually came."
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-05", "source": "https://pypi.org/project/weaviate-client/4.20.3/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "weaviate-client 4.20.2 → 4.20.3，authlib 的声明从「<2.0.0,>=1.6.5」变为「<2.0.0,>=1.6.7」。这趟升级带谁同行，发行包和锁文件得分开问。"
updatedDate: 2026-12-12
---

## Comparing 4.20.2 with 4.20.3

Find `authlib` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.20.2 and 4.20.3. A dependency can also arrive through another package.

| Release | Declaration for authlib |
|---|---|
| 4.20.2 | `<2.0.0,>=1.6.5` |
| 4.20.3 | `<2.0.0,>=1.6.7` |

## Inspect both wheels

The comparison uses `weaviate_client-4.20.2-py3-none-any.whl` and `weaviate_client-4.20.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weaviate_client-4.20.2-py3-none-any.whl"
python inspect_ai_wheel.py "weaviate_client-4.20.3-py3-none-any.whl"
```

[PyPI · 4.20.2 · 2026-03-04](https://pypi.org/project/weaviate-client/4.20.2/#files) · [PyPI · 4.20.3 · 2026-03-05](https://pypi.org/project/weaviate-client/4.20.3/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `authlib 1.6.5` as a boundary case. It satisfies the specifier in `weaviate-client 4.20.2` and falls outside the one in 4.20.3. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `authlib` used with `weaviate-client 4.20.3` meet both `<2.0.0,>=1.6.5` and `<2.0.0,>=1.6.7`? Which constraint could block a rollback?
