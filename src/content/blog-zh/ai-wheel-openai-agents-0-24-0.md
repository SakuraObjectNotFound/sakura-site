---
title: "openai-agents 0.24.0 · session_persistence.save_resumed_turn_items 增加显式参数 held_write"
description: "对照 openai-agents 的 0.23.1 和 0.24.0 两份 Python 发行文件，session_persistence.save_resumed_turn_items 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-15", "source": "https://pypi.org/project/openai-agents/0.24.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.23.1 到 0.24.0 的变化

从 0.23.1 升到 0.24.0 时，先看 `agents.run_internal.session_persistence.save_resumed_turn_items` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `held_write`, `claim_held`, `handoff_input_filtered`, `filtered_context_items`

## 对照发行文件

对照对象是 `openai_agents-0.23.1-py3-none-any.whl` 与 `openai_agents-0.24.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openai_agents-0.23.1-py3-none-any.whl" "agents.run_internal.session_persistence.save_resumed_turn_items"
python inspect_ai_wheel.py "openai_agents-0.24.0-py3-none-any.whl" "agents.run_internal.session_persistence.save_resumed_turn_items"
```

[PyPI · 0.23.1 · 2026-10-02](https://pypi.org/project/openai-agents/0.23.1/#files) · [PyPI · 0.24.0 · 2026-10-15](https://pypi.org/project/openai-agents/0.24.0/#files)

## 在项目里做一次回归测试

保留一条在 0.23.1 下通过的 `save_resumed_turn_items` 调用，原样放到 0.24.0 里跑一遍。再按新签名给 `held_write` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `held_write` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.24.0 调用 `save_resumed_turn_items` 时，省略 `held_write` 会取什么值？你准备拿哪一项结果和 0.23.1 对照？
