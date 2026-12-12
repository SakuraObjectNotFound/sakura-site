---
title: "openai 2.32.0 · Responses.connect 增加显式参数 on_reconnecting"
description: "对照 openai 的 2.31.0 和 2.32.0 两份 Python 发行文件，Responses.connect 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-15", "source": "https://pypi.org/project/openai/2.32.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.31.0 到 2.32.0 的变化

从 2.31.0 升到 2.32.0 时，先看 `openai.resources.responses.responses.Responses.connect` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `on_reconnecting`, `max_retries`, `initial_delay`, `max_delay`, `max_queue_size`

## 对照发行文件

对照对象是 `openai-2.31.0-py3-none-any.whl` 与 `openai-2.32.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai-2.31.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.connect"
python inspect_ai_wheel.py "openai-2.32.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.connect"
```

[PyPI · 2.31.0 · 2026-04-08](https://pypi.org/project/openai/2.31.0/#files) · [PyPI · 2.32.0 · 2026-04-15](https://pypi.org/project/openai/2.32.0/#files)

## 在项目里做一次回归测试

保留一条在 2.31.0 下通过的 `connect` 调用，原样放到 2.32.0 里跑一遍。再按新签名给 `on_reconnecting` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`openai.resources.responses.responses.Responses.connect` 在 2.32.0 新增了 `on_reconnecting`，并给它留了默认值。我的第一条测试会沿用 2.31.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `openai.resources.responses.responses.Responses.connect` 的参数？从 2.31.0 升到 2.32.0 后，怎样用一次测试查明 `on_reconnecting` 是否仍由这一层决定？
