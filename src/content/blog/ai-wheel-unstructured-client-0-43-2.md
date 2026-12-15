---
title: "unstructured-client 0.43.2 · the Python installation requirement"
description: "Ask both machines for a version number. Who gets an admission ticket? In unstructured-client, Requires-Python went from “>=3.9.2” in 0.42.12 to “>=3.11” in 0.43.2."
pubDate: 2026-04-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-04", "source": "https://pypi.org/project/unstructured-client/0.43.2/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "电脑和服务器各报一个数，看看谁能拿到安装入场券。unstructured-client 0.42.12 → 0.43.2，Requires-Python 的声明从「>=3.9.2」变为「>=3.11」。"
updatedDate: 2026-12-12
---

## Comparing 0.42.12 with 0.43.2

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.42.12 | `>=3.9.2` |
| 0.43.2 | `>=3.11` |

## Inspect both wheels

The comparison uses `unstructured_client-0.42.12-py3-none-any.whl` and `unstructured_client-0.43.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unstructured_client-0.42.12-py3-none-any.whl"
python inspect_ai_wheel.py "unstructured_client-0.43.2-py3-none-any.whl"
```

[PyPI · 0.42.12 · 2026-03-25](https://pypi.org/project/unstructured-client/0.42.12/#files) · [PyPI · 0.43.2 · 2026-04-04](https://pypi.org/project/unstructured-client/0.43.2/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `unstructured-client 0.42.12` and falls outside the one in 0.43.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `unstructured-client 0.43.2` meet both `>=3.9.2` and `>=3.11`? Which constraint could block a rollback?
