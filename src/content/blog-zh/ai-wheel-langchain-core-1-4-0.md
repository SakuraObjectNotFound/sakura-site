---
title: "langchain-core 1.4.0 · utils.convert_to_openai_messages 增加显式参数 pass_through_unknown_blocks"
description: "对照 langchain-core 的 0.3.86 和 1.4.0 两份 Python 发行文件，utils.convert_to_openai_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://pypi.org/project/langchain-core/1.4.0/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.86 到 1.4.0 的变化

从 0.3.86 升到 1.4.0 时，先看 `langchain_core.messages.utils.convert_to_openai_messages` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `pass_through_unknown_blocks`

## 对照发行文件

对照对象是 `langchain_core-0.3.86-py3-none-any.whl` 与 `langchain_core-1.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langchain_core-0.3.86-py3-none-any.whl" "langchain_core.messages.utils.convert_to_openai_messages"
python inspect_ai_wheel.py "langchain_core-1.4.0-py3-none-any.whl" "langchain_core.messages.utils.convert_to_openai_messages"
```

[PyPI · 0.3.86 · 2026-05-07](https://pypi.org/project/langchain-core/0.3.86/#files) · [PyPI · 1.4.0 · 2026-05-11](https://pypi.org/project/langchain-core/1.4.0/#files)

## 在项目里做一次回归测试

保留一条在 0.3.86 下通过的 `convert_to_openai_messages` 调用，原样放到 1.4.0 里跑一遍。再按新签名给 `pass_through_unknown_blocks` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `pass_through_unknown_blocks` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.4.0 调用 `convert_to_openai_messages` 时，省略 `pass_through_unknown_blocks` 会取什么值？你准备拿哪一项结果和 0.3.86 对照？
