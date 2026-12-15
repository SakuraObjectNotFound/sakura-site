---
title: "unstructured-client 0.42.10 · pypdfium2 in the dependency manifest"
description: "Recognise the name? Read the fine print beside it too. In unstructured-client, pypdfium2 went from “no direct entry” in 0.42.8 to “>=5.0.0” in 0.42.10."
pubDate: 2026-02-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-03", "source": "https://pypi.org/project/unstructured-client/0.42.10/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "名字眼熟也得看小字，版本条件就藏在后面。unstructured-client 0.42.8 → 0.42.10，pypdfium2 的声明从「未列入直接依赖」变为「>=5.0.0」。"
updatedDate: 2026-12-12
---

## Comparing 0.42.8 with 0.42.10

Find `pypdfium2` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.42.8 and 0.42.10. A dependency can also arrive through another package.

| Release | Declaration for pypdfium2 |
|---|---|
| 0.42.8 | not listed directly |
| 0.42.10 | `>=5.0.0` |

## Inspect both wheels

The comparison uses `unstructured_client-0.42.8-py3-none-any.whl` and `unstructured_client-0.42.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unstructured_client-0.42.8-py3-none-any.whl"
python inspect_ai_wheel.py "unstructured_client-0.42.10-py3-none-any.whl"
```

[PyPI · 0.42.8 · 2026-01-14](https://pypi.org/project/unstructured-client/0.42.8/#files) · [PyPI · 0.42.10 · 2026-02-03](https://pypi.org/project/unstructured-client/0.42.10/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`unstructured-client 0.42.10` lists `pypdfium2` as a direct dependency. I would check the 0.42.8 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `unstructured-client 0.42.10`, which package in your environment sets the tightest constraint on `pypdfium2`? What version would the resolver pick after the upgrade?
