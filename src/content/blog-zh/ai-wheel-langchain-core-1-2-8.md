---
title: "langchain-core 1.2.8 · utils.get_buffer_string 增加显式参数 system_prefix"
description: "对照 langchain-core 的 0.3.83 和 1.2.8 两份 Python 发行文件，utils.get_buffer_string 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-02", "source": "https://pypi.org/project/langchain-core/1.2.8/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.83 到 1.2.8 的变化

从 0.3.83 升到 1.2.8 时，先看 `langchain_core.messages.utils.get_buffer_string` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `system_prefix`, `function_prefix`, `tool_prefix`, `message_separator`, `format`

## 对照发行文件

对照对象是 `langchain_core-0.3.83-py3-none-any.whl` 与 `langchain_core-1.2.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langchain_core-0.3.83-py3-none-any.whl" "langchain_core.messages.utils.get_buffer_string"
python inspect_ai_wheel.py "langchain_core-1.2.8-py3-none-any.whl" "langchain_core.messages.utils.get_buffer_string"
```

[PyPI · 0.3.83 · 2026-01-13](https://pypi.org/project/langchain-core/0.3.83/#files) · [PyPI · 1.2.8 · 2026-02-02](https://pypi.org/project/langchain-core/1.2.8/#files)

## 在项目里做一次回归测试

保留一条在 0.3.83 下通过的 `get_buffer_string` 调用，原样放到 1.2.8 里跑一遍。再按新签名给 `system_prefix` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `system_prefix` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.2.8 调用 `get_buffer_string` 时，省略 `system_prefix` 会取什么值？你准备拿哪一项结果和 0.3.83 对照？
