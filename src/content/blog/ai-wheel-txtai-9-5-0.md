---
title: "txtai 9.5.0 · HFTrainer.prepare adds the named parameter merge"
description: "Give that old call a checkup against the new parameter list. HFTrainer.prepare names merge explicitly in txtai 9.5.0. The 9.4.1 signature leaves it off the list."
pubDate: 2026-02-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-12", "source": "https://pypi.org/project/txtai/9.5.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "给旧调用做体检，先摸清新版的形参。HFTrainer.prepare 在 txtai 9.5.0 明列了 merge，9.4.1 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 9.4.1 with 9.5.0

Compare the signature of `txtai.pipeline.train.hftrainer.HFTrainer.prepare` in 9.4.1 and 9.5.0. Start with the arguments your application passes by name.

- New named parameters · `merge`
- New names without a default · `merge`

## Inspect both wheels

The comparison uses `txtai-9.4.1-py3-none-any.whl` and `txtai-9.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "txtai-9.4.1-py3-none-any.whl" "txtai.pipeline.train.hftrainer.HFTrainer.prepare"
python inspect_ai_wheel.py "txtai-9.5.0-py3-none-any.whl" "txtai.pipeline.train.hftrainer.HFTrainer.prepare"
```

[PyPI · 9.4.1 · 2026-01-23](https://pypi.org/project/txtai/9.4.1/#files) · [PyPI · 9.5.0 · 2026-02-12](https://pypi.org/project/txtai/9.5.0/#files)

## A regression check for your project

Find a call to `prepare` in your tests that worked with 9.4.1. Bind its arguments against the 9.5.0 signature. Record where `merge` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would keep one call to `txtai.pipeline.train.hftrainer.HFTrainer.prepare` that omits `merge`. The 9.4.1 signature did not require it, but 9.5.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `merge`? What should happen if it reaches `prepare` without that value?
