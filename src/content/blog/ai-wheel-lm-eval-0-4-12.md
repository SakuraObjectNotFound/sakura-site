---
title: "lm-eval 0.4.12 · utils.chunks adds the named parameter _iter"
description: "Pairing old code with new docs? Circle this name. Compare utils.chunks in lm-eval 0.4.11 and 0.4.12. The newer signature names _iter explicitly."
pubDate: 2026-05-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://pypi.org/project/lm-eval/0.4.12/#files", "publisher": "lm-eval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。从 lm-eval 0.4.11 升到 0.4.12，_iter 出现在 utils.chunks 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.4.11 with 0.4.12

Compare the signature of `lm_eval.models.utils.chunks` in 0.4.11 and 0.4.12. Start with the arguments your application passes by name.

- New named parameters · `_iter`
- Names found only in the earlier definition · `iter`
- New names without a default · `_iter`
- Names formerly required in the definition · `iter`

## Inspect both wheels

The comparison uses `lm_eval-0.4.11-py3-none-any.whl` and `lm_eval-0.4.12-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "lm_eval-0.4.11-py3-none-any.whl" "lm_eval.models.utils.chunks"
python inspect_ai_wheel.py "lm_eval-0.4.12-py3-none-any.whl" "lm_eval.models.utils.chunks"
```

[PyPI · 0.4.11 · 2026-02-13](https://pypi.org/project/lm-eval/0.4.11/#files) · [PyPI · 0.4.12 · 2026-05-11](https://pypi.org/project/lm-eval/0.4.12/#files)

## A regression check for your project

Find a call to `chunks` in your tests that worked with 0.4.11. Bind its arguments against the 0.4.12 signature. Record where `_iter` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-05/)

## Reflections

`lm_eval.models.utils.chunks` requires `_iter` in 0.4.12. The name `iter` from 0.4.11 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `lm_eval.models.utils.chunks`? What test would tell you whether it still controls `_iter` after the move from 0.4.11 to 0.4.12?
