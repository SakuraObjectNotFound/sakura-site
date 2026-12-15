---
title: "haystack-ai 2.28.0 · Agent.run now requires messages"
description: "Can you still hand in a blank here? haystack-ai 2.27.0 → 2.28.0 adds messages to the parameters without defaults in Agent.run."
pubDate: 2026-04-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-20", "source": "https://pypi.org/project/haystack-ai/2.28.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "这格还能交白卷吗？haystack-ai 2.27.0 → 2.28.0，Agent.run 的无默认值形参里多了 messages。"
updatedDate: 2026-12-12
---

## Comparing 2.27.0 with 2.28.0

Compare the signature of `haystack.components.agents.agent.Agent.run` in 2.27.0 and 2.28.0. Start with the arguments your application passes by name.

- New names without a default · `messages`

## Inspect both wheels

The comparison uses `haystack_ai-2.27.0-py3-none-any.whl` and `haystack_ai-2.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "haystack_ai-2.27.0-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
python inspect_ai_wheel.py "haystack_ai-2.28.0-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
```

[PyPI · 2.27.0 · 2026-04-01](https://pypi.org/project/haystack-ai/2.27.0/#files) · [PyPI · 2.28.0 · 2026-04-20](https://pypi.org/project/haystack-ai/2.28.0/#files)

## A regression check for your project

Find a call to `run` in your tests that worked with 2.27.0. Bind its arguments against the 2.28.0 signature. Record where `messages` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would keep one call to `haystack.components.agents.agent.Agent.run` that omits `messages`. The 2.27.0 signature did not require it, but 2.28.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `messages`? What should happen if it reaches `run` without that value?
