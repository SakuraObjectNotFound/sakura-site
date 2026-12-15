---
title: "openrouter 1.3.106 · PrivateProviders.create drops the named parameter data_policy"
description: "A vacant seat on the parameter list. Look for clues at the call site. From openrouter 1.3.105 to 1.3.106, PrivateProviders.create drops data_policy from its explicit parameter list."
pubDate: 2026-11-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-31", "source": "https://pypi.org/project/openrouter/1.3.106/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "参数表上空了个座，往调用处找找线索。openrouter 1.3.105 → 1.3.106，PrivateProviders.create 不再显式列出 data_policy。"
updatedDate: 2026-12-12
---

## Comparing 1.3.105 with 1.3.106

Compare the signature of `openrouter.private_providers.PrivateProviders.create` in 1.3.105 and 1.3.106. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `data_policy`

## Inspect both wheels

The comparison uses `openrouter-1.3.105-py3-none-any.whl` and `openrouter-1.3.106-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openrouter-1.3.105-py3-none-any.whl" "openrouter.private_providers.PrivateProviders.create"
python inspect_ai_wheel.py "openrouter-1.3.106-py3-none-any.whl" "openrouter.private_providers.PrivateProviders.create"
```

[PyPI · 1.3.105 · 2026-10-30](https://pypi.org/project/openrouter/1.3.105/#files) · [PyPI · 1.3.106 · 2026-10-31](https://pypi.org/project/openrouter/1.3.106/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

For `openrouter 1.3.106`, I would search configuration dictionaries for `data_policy`. The signature of `openrouter.private_providers.PrivateProviders.create` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `data_policy` go when you replay a call to `create` against 1.3.106? Check the wrapper as well as the function signature.
