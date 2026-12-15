---
title: "datasets 4.8.5 · table.embed_array_storage adds the named parameter local_files"
description: "Compare table.embed_array_storage in datasets 4.8.4 and 4.8.5. The newer signature names local_files explicitly. Two wheels on the table. Who got the extra seat?"
pubDate: 2026-04-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-27", "source": "https://pypi.org/project/datasets/4.8.5/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "从 datasets 4.8.4 升到 4.8.5，local_files 出现在 table.embed_array_storage 的显式形参里。两份 wheel 摊在桌上，多出来的座位留给了谁？"
updatedDate: 2026-12-12
---

## Comparing 4.8.4 with 4.8.5

Compare the signature of `datasets.table.embed_array_storage` in 4.8.4 and 4.8.5. Start with the arguments your application passes by name.

- New named parameters · `local_files`, `remote_files`

## Inspect both wheels

The comparison uses `datasets-4.8.4-py3-none-any.whl` and `datasets-4.8.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "datasets-4.8.4-py3-none-any.whl" "datasets.table.embed_array_storage"
python inspect_ai_wheel.py "datasets-4.8.5-py3-none-any.whl" "datasets.table.embed_array_storage"
```

[PyPI · 4.8.4 · 2026-03-23](https://pypi.org/project/datasets/4.8.4/#files) · [PyPI · 4.8.5 · 2026-04-27](https://pypi.org/project/datasets/4.8.5/#files)

## A regression check for your project

Take a working 4.8.4 call to `embed_array_storage` and repeat it on 4.8.5 with the same arguments. Then pass `local_files` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.8.5.

[This month in AI](/ai/month/2026-04/)

## Reflections

`datasets.table.embed_array_storage` gained `local_files` with a default in 4.8.5. I would first replay the call used in 4.8.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `datasets.table.embed_array_storage`? What test would tell you whether it still controls `local_files` after the move from 4.8.4 to 4.8.5?
