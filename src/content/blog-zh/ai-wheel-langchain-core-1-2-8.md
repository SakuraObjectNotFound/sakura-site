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

```shell
python inspect_ai_wheel.py "langchain_core-0.3.83-py3-none-any.whl" "langchain_core.messages.utils.get_buffer_string"
python inspect_ai_wheel.py "langchain_core-1.2.8-py3-none-any.whl" "langchain_core.messages.utils.get_buffer_string"
```

[PyPI · 0.3.83 · 2026-01-13](https://pypi.org/project/langchain-core/0.3.83/#files) · [PyPI · 1.2.8 · 2026-02-02](https://pypi.org/project/langchain-core/1.2.8/#files)

## 在项目里做一次回归测试

保留一条在 0.3.83 下通过的 `get_buffer_string` 调用，原样放到 1.2.8 里跑一遍。再按新签名给 `system_prefix` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`langchain_core.messages.utils.get_buffer_string` 在 1.2.8 新增了 `system_prefix`，并给它留了默认值。我的第一条测试会沿用 0.3.83 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `langchain_core.messages.utils.get_buffer_string` 的参数？从 0.3.83 升到 1.2.8 后，怎样用一次测试查明 `system_prefix` 是否仍由这一层决定？
