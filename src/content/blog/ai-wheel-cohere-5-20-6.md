---
title: "cohere 5.20.6 · Client.embed adds the named parameter output_dimension"
description: "Client.embed names output_dimension explicitly in cohere 5.20.6. The 5.20.5 signature leaves it off the list. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-02-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-18", "source": "https://pypi.org/project/cohere/5.20.6/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "Client.embed 在 cohere 5.20.6 明列了 output_dimension，5.20.5 的签名没列这一项。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 5.20.5 with 5.20.6

Compare the signature of `cohere.manually_maintained.cohere_aws.client.Client.embed` in 5.20.5 and 5.20.6. Start with the arguments your application passes by name.

- New named parameters · `output_dimension`, `embedding_types`

## Inspect both wheels

The comparison uses `cohere-5.20.5-py3-none-any.whl` and `cohere-5.20.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "cohere-5.20.5-py3-none-any.whl" "cohere.manually_maintained.cohere_aws.client.Client.embed"
python inspect_ai_wheel.py "cohere-5.20.6-py3-none-any.whl" "cohere.manually_maintained.cohere_aws.client.Client.embed"
```

[PyPI · 5.20.5 · 2026-02-11](https://pypi.org/project/cohere/5.20.5/#files) · [PyPI · 5.20.6 · 2026-02-18](https://pypi.org/project/cohere/5.20.6/#files)

## A regression check for your project

Take a working 5.20.5 call to `embed` and repeat it on 5.20.6 with the same arguments. Then pass `output_dimension` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 5.20.6.

[This month in AI](/ai/month/2026-02/)

## Reflections

`cohere.manually_maintained.cohere_aws.client.Client.embed` gained `output_dimension` with a default in 5.20.6. I would first replay the call used in 5.20.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `cohere.manually_maintained.cohere_aws.client.Client.embed`? What test would tell you whether it still controls `output_dimension` after the move from 5.20.5 to 5.20.6?
