---
title: "ragas 0.4.4 · base.llm_factory adds the named parameter mode"
description: "The call site hasn’t moved. The signature pulled up another chair. Compare base.llm_factory in ragas 0.4.3 and 0.4.4. The newer signature names mode explicitly."
pubDate: 2026-11-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-14", "source": "https://pypi.org/project/ragas/0.4.4/#files", "publisher": "ragas · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "调用处还没动，形参表已经加了把椅子。从 ragas 0.4.3 升到 0.4.4，mode 出现在 base.llm_factory 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.4.3 with 0.4.4

Compare the signature of `ragas.llms.base.llm_factory` in 0.4.3 and 0.4.4. Start with the arguments your application passes by name.

- New named parameters · `mode`

## Inspect both wheels

The comparison uses `ragas-0.4.3-py3-none-any.whl` and `ragas-0.4.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "ragas-0.4.3-py3-none-any.whl" "ragas.llms.base.llm_factory"
python inspect_ai_wheel.py "ragas-0.4.4-py3-none-any.whl" "ragas.llms.base.llm_factory"
```

[PyPI · 0.4.3 · 2026-01-13](https://pypi.org/project/ragas/0.4.3/#files) · [PyPI · 0.4.4 · 2026-11-14](https://pypi.org/project/ragas/0.4.4/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

`ragas.llms.base.llm_factory` gained `mode` with a default in 0.4.4. I would first replay the call used in 0.4.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `llm_factory` use when you omit `mode` in 0.4.4? Which observable result would you compare with 0.4.3?
