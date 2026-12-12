---
title: "unstructured-client 0.42.10 · pypdfium2 in the dependency manifest"
description: "Compare the unstructured-client manifests for 0.42.8 and 0.42.10 to see how pypdfium2 affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-03", "source": "https://pypi.org/project/unstructured-client/0.42.10/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 unstructured-client 0.42.8 与 0.42.10 的发行元数据，检查 pypdfium2 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unstructured_client-0.42.8-py3-none-any.whl"
python inspect_ai_wheel.py "unstructured_client-0.42.10-py3-none-any.whl"
```

[PyPI · 0.42.8 · 2026-01-14](https://pypi.org/project/unstructured-client/0.42.8/#files) · [PyPI · 0.42.10 · 2026-02-03](https://pypi.org/project/unstructured-client/0.42.10/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would place the project lock entry for pypdfium2 beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `pypdfium2`? What version would the resolver pick after the upgrade?
