---
title: "weave 0.52.43 · llm_completion.lite_llm_completion drops the named parameter return_type"
description: "Pause before pasting that example. One old friend has moved out of the parentheses. From weave 0.52.42 to 0.52.43, llm_completion.lite_llm_completion drops return_type from its explicit parameter list."
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/weave/0.52.43/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "旧示例先别一键复制，括号里有位老朋友搬走了。weave 0.52.42 → 0.52.43，llm_completion.lite_llm_completion 不再显式列出 return_type。"
updatedDate: 2026-12-12
---

## Comparing 0.52.42 with 0.52.43

Compare the signature of `weave.trace_server.llm_completion.lite_llm_completion` in 0.52.42 and 0.52.43. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `return_type`

## Inspect both wheels

The comparison uses `weave-0.52.42-py3-none-any.whl` and `weave-0.52.43-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weave-0.52.42-py3-none-any.whl" "weave.trace_server.llm_completion.lite_llm_completion"
python inspect_ai_wheel.py "weave-0.52.43-py3-none-any.whl" "weave.trace_server.llm_completion.lite_llm_completion"
```

[PyPI · 0.52.42 · 2026-06-02](https://pypi.org/project/weave/0.52.42/#files) · [PyPI · 0.52.43 · 2026-06-15](https://pypi.org/project/weave/0.52.43/#files)

## A regression check for your project

Search your call sites for `return_type`. Trace one value through the wrapper down to `lite_llm_completion`. Test the call with the same input on 0.52.42 and 0.52.43, and check where each version consumes that value.

[This month in AI](/ai/month/2026-06/)

## Reflections

For `weave 0.52.43`, I would search configuration dictionaries for `return_type`. The signature of `weave.trace_server.llm_completion.lite_llm_completion` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `return_type` go when you replay a call to `lite_llm_completion` against 0.52.43? Check the wrapper as well as the function signature.
