---
title: "comet-ml 3.58.4 · connection_helpers.get_clientlib_params drops the named parameter api_key"
description: "A vacant seat on the parameter list. Look for clues at the call site. From comet-ml 3.58.3 to 3.58.4, connection_helpers.get_clientlib_params drops api_key from its explicit parameter list."
pubDate: 2026-07-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-16", "source": "https://pypi.org/project/comet-ml/3.58.4/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "参数表上空了个座，往调用处找找线索。comet-ml 3.58.3 → 3.58.4，connection_helpers.get_clientlib_params 不再显式列出 api_key。"
updatedDate: 2026-12-12
---

## Comparing 3.58.3 with 3.58.4

Compare the signature of `comet_ml.connection.connection_helpers.get_clientlib_params` in 3.58.3 and 3.58.4. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `api_key`
- Names formerly required in the definition · `api_key`

## Inspect both wheels

The comparison uses `comet_ml-3.58.3-py3-none-any.whl` and `comet_ml-3.58.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.3-py3-none-any.whl" "comet_ml.connection.connection_helpers.get_clientlib_params"
python inspect_ai_wheel.py "comet_ml-3.58.4-py3-none-any.whl" "comet_ml.connection.connection_helpers.get_clientlib_params"
```

[PyPI · 3.58.3 · 2026-06-16](https://pypi.org/project/comet-ml/3.58.3/#files) · [PyPI · 3.58.4 · 2026-07-16](https://pypi.org/project/comet-ml/3.58.4/#files)

## A regression check for your project

Search your call sites for `api_key`. Trace one value through the wrapper down to `get_clientlib_params`. Test the call with the same input on 3.58.3 and 3.58.4, and check where each version consumes that value.

[This month in AI](/ai/month/2026-07/)

## Reflections

For `comet-ml 3.58.4`, I would search configuration dictionaries for `api_key`. The signature of `comet_ml.connection.connection_helpers.get_clientlib_params` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `api_key` go when you replay a call to `get_clientlib_params` against 3.58.4? Check the wrapper as well as the function signature.
