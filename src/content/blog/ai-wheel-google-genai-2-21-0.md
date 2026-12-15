---
title: "google-genai 2.21.0 · Files.download adds the named parameter destination"
description: "Files.download names destination explicitly in google-genai 2.21.0. The 2.20.0 signature leaves it off the list. Two wheels on the table. Who got the extra seat?"
pubDate: 2026-09-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-31", "source": "https://pypi.org/project/google-genai/2.21.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "Files.download 在 google-genai 2.21.0 明列了 destination，2.20.0 的签名没列这一项。两份 wheel 摊在桌上，多出来的座位留给了谁？"
updatedDate: 2026-12-12
---

## Comparing 2.20.0 with 2.21.0

Compare the signature of `google.genai.files.Files.download` in 2.20.0 and 2.21.0. Start with the arguments your application passes by name.

- New named parameters · `destination`

## Inspect both wheels

The comparison uses `google_genai-2.20.0-py3-none-any.whl` and `google_genai-2.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_genai-2.20.0-py3-none-any.whl" "google.genai.files.Files.download"
python inspect_ai_wheel.py "google_genai-2.21.0-py3-none-any.whl" "google.genai.files.Files.download"
```

[PyPI · 2.20.0 · 2026-08-25](https://pypi.org/project/google-genai/2.20.0/#files) · [PyPI · 2.21.0 · 2026-08-31](https://pypi.org/project/google-genai/2.21.0/#files)

## A regression check for your project

Take a working 2.20.0 call to `download` and repeat it on 2.21.0 with the same arguments. Then pass `destination` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.21.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

`google.genai.files.Files.download` gained `destination` with a default in 2.21.0. I would first replay the call used in 2.20.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `download` use when you omit `destination` in 2.21.0? Which observable result would you compare with 2.20.0?
