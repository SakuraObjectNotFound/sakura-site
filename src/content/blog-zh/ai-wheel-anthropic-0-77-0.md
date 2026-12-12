---
title: "anthropic 0.77.0 · Messages.stream 增加显式参数 output_config"
description: "对照 anthropic 的 0.76.0 和 0.77.0 两份 Python 发行文件，Messages.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/anthropic/0.77.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.76.0 到 0.77.0 的变化

从 0.76.0 升到 0.77.0 时，先看 `anthropic.resources.messages.messages.Messages.stream` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `output_config`, `output_format`

## 对照发行文件

对照对象是 `anthropic-0.76.0-py3-none-any.whl` 与 `anthropic-0.77.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "anthropic-0.76.0-py3-none-any.whl" "anthropic.resources.messages.messages.Messages.stream"
python inspect_ai_wheel.py "anthropic-0.77.0-py3-none-any.whl" "anthropic.resources.messages.messages.Messages.stream"
```

[PyPI · 0.76.0 · 2026-01-13](https://pypi.org/project/anthropic/0.76.0/#files) · [PyPI · 0.77.0 · 2026-01-29](https://pypi.org/project/anthropic/0.77.0/#files)

## 在项目里做一次回归测试

保留一条在 0.76.0 下通过的 `stream` 调用，原样放到 0.77.0 里跑一遍。再按新签名给 `output_config` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`anthropic.resources.messages.messages.Messages.stream` 在 0.77.0 新增了 `output_config`，并给它留了默认值。我的第一条测试会沿用 0.76.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `anthropic.resources.messages.messages.Messages.stream` 的参数？从 0.76.0 升到 0.77.0 后，怎样用一次测试查明 `output_config` 是否仍由这一层决定？
