---
title: "langchain-core 1.2.29 · utils.count_tokens_approximately 增加显式参数 tokens_per_image"
description: "对照 langchain-core 的 0.3.84 和 1.2.29 两份 Python 发行文件，utils.count_tokens_approximately 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-14", "source": "https://pypi.org/project/langchain-core/1.2.29/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.84 到 1.2.29 的变化

从 0.3.84 升到 1.2.29 时，先看 `langchain_core.messages.utils.count_tokens_approximately` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `tokens_per_image`, `use_usage_metadata_scaling`, `tools`

## 对照发行文件

对照对象是 `langchain_core-0.3.84-py3-none-any.whl` 与 `langchain_core-1.2.29-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langchain_core-0.3.84-py3-none-any.whl" "langchain_core.messages.utils.count_tokens_approximately"
python inspect_ai_wheel.py "langchain_core-1.2.29-py3-none-any.whl" "langchain_core.messages.utils.count_tokens_approximately"
```

[PyPI · 0.3.84 · 2026-04-08](https://pypi.org/project/langchain-core/0.3.84/#files) · [PyPI · 1.2.29 · 2026-04-14](https://pypi.org/project/langchain-core/1.2.29/#files)

## 在项目里做一次回归测试

保留一条在 0.3.84 下通过的 `count_tokens_approximately` 调用，原样放到 1.2.29 里跑一遍。再按新签名给 `tokens_per_image` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `tokens_per_image` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.2.29 调用 `count_tokens_approximately` 时，省略 `tokens_per_image` 会取什么值？你准备拿哪一项结果和 0.3.84 对照？
