---
title: "openai-agents 0.24.0 · session_persistence.save_resumed_turn_items adds the named parameter held_write"
description: "A quick code review puzzle. Which entry just got a name tag? session_persistence.save_resumed_turn_items names held_write explicitly in openai-agents 0.24.0. The 0.23.1 signature leaves it off the list."
pubDate: 2026-10-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-15", "source": "https://pypi.org/project/openai-agents/0.24.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？session_persistence.save_resumed_turn_items 在 openai-agents 0.24.0 明列了 held_write，0.23.1 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.23.1 with 0.24.0

Compare the signature of `agents.run_internal.session_persistence.save_resumed_turn_items` in 0.23.1 and 0.24.0. Start with the arguments your application passes by name.

- New named parameters · `held_write`, `claim_held`, `handoff_input_filtered`, `filtered_context_items`

## Inspect both wheels

The comparison uses `openai_agents-0.23.1-py3-none-any.whl` and `openai_agents-0.24.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai_agents-0.23.1-py3-none-any.whl" "agents.run_internal.session_persistence.save_resumed_turn_items"
python inspect_ai_wheel.py "openai_agents-0.24.0-py3-none-any.whl" "agents.run_internal.session_persistence.save_resumed_turn_items"
```

[PyPI · 0.23.1 · 2026-10-02](https://pypi.org/project/openai-agents/0.23.1/#files) · [PyPI · 0.24.0 · 2026-10-15](https://pypi.org/project/openai-agents/0.24.0/#files)

## A regression check for your project

Take a working 0.23.1 call to `save_resumed_turn_items` and repeat it on 0.24.0 with the same arguments. Then pass `held_write` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.24.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`agents.run_internal.session_persistence.save_resumed_turn_items` gained `held_write` with a default in 0.24.0. I would first replay the call used in 0.23.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `agents.run_internal.session_persistence.save_resumed_turn_items`? What test would tell you whether it still controls `held_write` after the move from 0.23.1 to 0.24.0?
