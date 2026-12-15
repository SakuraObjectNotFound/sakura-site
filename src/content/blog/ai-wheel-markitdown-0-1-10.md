---
title: "markitdown 0.1.10 · pre_process.pre_process_docx adds the named parameter archive_limits"
description: "Compare pre_process.pre_process_docx in markitdown 0.1.9 and 0.1.10. The newer signature names archive_limits explicitly. Before copying the new example, ask the old wheel if it knows the name."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/markitdown/0.1.10/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "从 markitdown 0.1.9 升到 0.1.10，archive_limits 出现在 pre_process.pre_process_docx 的显式形参里。复制新版示例之前，先问问旧包认不认这个名字。"
updatedDate: 2026-12-12
---

## Comparing 0.1.9 with 0.1.10

Compare the signature of `markitdown.converter_utils.docx.pre_process.pre_process_docx` in 0.1.9 and 0.1.10. Start with the arguments your application passes by name.

- New named parameters · `archive_limits`

## Inspect both wheels

The comparison uses `markitdown-0.1.9-py3-none-any.whl` and `markitdown-0.1.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "markitdown-0.1.9-py3-none-any.whl" "markitdown.converter_utils.docx.pre_process.pre_process_docx"
python inspect_ai_wheel.py "markitdown-0.1.10-py3-none-any.whl" "markitdown.converter_utils.docx.pre_process.pre_process_docx"
```

[PyPI · 0.1.9 · 2026-10-21](https://pypi.org/project/markitdown/0.1.9/#files) · [PyPI · 0.1.10 · 2026-12-03](https://pypi.org/project/markitdown/0.1.10/#files)

## A regression check for your project

Take a working 0.1.9 call to `pre_process_docx` and repeat it on 0.1.10 with the same arguments. Then pass `archive_limits` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.1.10.

[This month in AI](/ai/month/2026-12/)

## Reflections

`markitdown.converter_utils.docx.pre_process.pre_process_docx` gained `archive_limits` with a default in 0.1.10. I would first replay the call used in 0.1.9, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `pre_process_docx` use when you omit `archive_limits` in 0.1.10? Which observable result would you compare with 0.1.9?
