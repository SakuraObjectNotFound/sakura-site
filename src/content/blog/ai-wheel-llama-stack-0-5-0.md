---
title: "llama-stack 0.5.0 · ScoringRouter.score_batch adds the named parameter request"
description: "ScoringRouter.score_batch names request explicitly in llama-stack 0.5.0. The 0.4.4 signature leaves it off the list. A new face on the parameter list. Can your wrapper pass it through?"
pubDate: 2026-02-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-05", "source": "https://pypi.org/project/llama-stack/0.5.0/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "ScoringRouter.score_batch 在 llama-stack 0.5.0 明列了 request，0.4.4 的签名没列这一项。参数表有了新面孔，看看封装层能不能把它递进去。"
updatedDate: 2026-12-12
---

## Comparing 0.4.4 with 0.5.0

Compare the signature of `llama_stack.core.routers.eval_scoring.ScoringRouter.score_batch` in 0.4.4 and 0.5.0. Start with the arguments your application passes by name.

- New named parameters · `request`
- Names found only in the earlier definition · `dataset_id`, `scoring_functions`, `save_results_dataset`
- New names without a default · `request`
- Names formerly required in the definition · `dataset_id`

## Inspect both wheels

The comparison uses `llama_stack-0.4.4-py3-none-any.whl` and `llama_stack-0.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_stack-0.4.4-py3-none-any.whl" "llama_stack.core.routers.eval_scoring.ScoringRouter.score_batch"
python inspect_ai_wheel.py "llama_stack-0.5.0-py3-none-any.whl" "llama_stack.core.routers.eval_scoring.ScoringRouter.score_batch"
```

[PyPI · 0.4.4 · 2026-01-30](https://pypi.org/project/llama-stack/0.4.4/#files) · [PyPI · 0.5.0 · 2026-02-05](https://pypi.org/project/llama-stack/0.5.0/#files)

## A regression check for your project

Find a call to `score_batch` in your tests that worked with 0.4.4. Bind its arguments against the 0.5.0 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-02/)

## Reflections

`llama_stack.core.routers.eval_scoring.ScoringRouter.score_batch` requires `request` in 0.5.0. The name `dataset_id` from 0.4.4 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `llama_stack.core.routers.eval_scoring.ScoringRouter.score_batch`? What test would tell you whether it still controls `request` after the move from 0.4.4 to 0.5.0?
