---
title: "mistralai 2.7.0 · SearchIndexes.set_index_summary adds the named parameter language"
description: "This name now answers roll call in the signature. mistralai 2.7.0 adds language to the named parameters of SearchIndexes.set_index_summary compared with 2.6.0."
pubDate: 2026-07-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-17", "source": "https://pypi.org/project/mistralai/2.7.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "这个名字终于能在签名里点到了。mistralai 2.6.0 → 2.7.0，SearchIndexes.set_index_summary 新增显式参数 language。"
updatedDate: 2026-12-12
---

## Comparing 2.6.0 with 2.7.0

Compare the signature of `mistralai.client.search_indexes.SearchIndexes.set_index_summary` in 2.6.0 and 2.7.0. Start with the arguments your application passes by name.

- New named parameters · `language`, `content`, `status`, `translated`
- Names found only in the earlier definition · `summary`
- New names without a default · `language`, `content`, `status`, `translated`
- Names formerly required in the definition · `summary`

## Inspect both wheels

The comparison uses `mistralai-2.6.0-py3-none-any.whl` and `mistralai-2.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mistralai-2.6.0-py3-none-any.whl" "mistralai.client.search_indexes.SearchIndexes.set_index_summary"
python inspect_ai_wheel.py "mistralai-2.7.0-py3-none-any.whl" "mistralai.client.search_indexes.SearchIndexes.set_index_summary"
```

[PyPI · 2.6.0 · 2026-07-06](https://pypi.org/project/mistralai/2.6.0/#files) · [PyPI · 2.7.0 · 2026-07-17](https://pypi.org/project/mistralai/2.7.0/#files)

## A regression check for your project

Find a call to `set_index_summary` in your tests that worked with 2.6.0. Bind its arguments against the 2.7.0 signature. Record where `language` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

`mistralai.client.search_indexes.SearchIndexes.set_index_summary` requires `language` in 2.7.0. The name `summary` from 2.6.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `mistralai.client.search_indexes.SearchIndexes.set_index_summary`? What test would tell you whether it still controls `language` after the move from 2.6.0 to 2.7.0?
