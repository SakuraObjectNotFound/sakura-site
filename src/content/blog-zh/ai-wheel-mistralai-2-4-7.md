---
title: "mistralai 2.4.7 · Chat.stream 增加显式参数 reasoning_effort"
description: "对照 mistralai 的 2.4.5 和 2.4.7 两份 Python 发行文件，Chat.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-25", "source": "https://pypi.org/project/mistralai/2.4.7/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.4.5 到 2.4.7 的变化

从 2.4.5 升到 2.4.7 时，先看 `mistralai.gcp.client.chat.Chat.stream` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `reasoning_effort`, `guardrails`

## 对照发行文件

对照对象是 `mistralai-2.4.5-py3-none-any.whl` 与 `mistralai-2.4.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "mistralai-2.4.5-py3-none-any.whl" "mistralai.gcp.client.chat.Chat.stream"
python inspect_ai_wheel.py "mistralai-2.4.7-py3-none-any.whl" "mistralai.gcp.client.chat.Chat.stream"
```

[PyPI · 2.4.5 · 2026-05-07](https://pypi.org/project/mistralai/2.4.5/#files) · [PyPI · 2.4.7 · 2026-05-25](https://pypi.org/project/mistralai/2.4.7/#files)

## 在项目里做一次回归测试

保留一条在 2.4.5 下通过的 `stream` 调用，原样放到 2.4.7 里跑一遍。再按新签名给 `reasoning_effort` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `reasoning_effort` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.4.7 调用 `stream` 时，省略 `reasoning_effort` 会取什么值？你准备拿哪一项结果和 2.4.5 对照？
