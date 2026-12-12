---
title: "openai-agents 0.13.0 · Converter.items_to_messages 增加显式参数 base_url"
description: "对照 openai-agents 的 0.12.5 和 0.13.0 两份 Python 发行文件，Converter.items_to_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/openai-agents/0.13.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.12.5 到 0.13.0 的变化

从 0.12.5 升到 0.13.0 时，先看 `agents.models.chatcmpl_converter.Converter.items_to_messages` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `base_url`, `should_replay_reasoning_content`

## 对照发行文件

对照对象是 `openai_agents-0.12.5-py3-none-any.whl` 与 `openai_agents-0.13.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openai_agents-0.12.5-py3-none-any.whl" "agents.models.chatcmpl_converter.Converter.items_to_messages"
python inspect_ai_wheel.py "openai_agents-0.13.0-py3-none-any.whl" "agents.models.chatcmpl_converter.Converter.items_to_messages"
```

[PyPI · 0.12.5 · 2026-03-19](https://pypi.org/project/openai-agents/0.12.5/#files) · [PyPI · 0.13.0 · 2026-03-23](https://pypi.org/project/openai-agents/0.13.0/#files)

## 在项目里做一次回归测试

保留一条在 0.12.5 下通过的 `items_to_messages` 调用，原样放到 0.13.0 里跑一遍。再按新签名给 `base_url` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `base_url` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.13.0 调用 `items_to_messages` 时，省略 `base_url` 会取什么值？你准备拿哪一项结果和 0.12.5 对照？
