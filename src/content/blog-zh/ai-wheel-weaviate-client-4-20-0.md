---
title: "weaviate-client 4.20.0 · ConnectionAsync.connect 增加显式参数 force"
description: "对照 weaviate-client 的 4.19.4 和 4.20.0 两份 Python 发行文件，ConnectionAsync.connect 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/weaviate-client/4.20.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.19.4 到 4.20.0 的变化

从 4.19.4 升到 4.20.0 时，先看 `weaviate.connect.v4.ConnectionAsync.connect` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `force`

## 对照发行文件

对照对象是 `weaviate_client-4.19.4-py3-none-any.whl` 与 `weaviate_client-4.20.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "weaviate_client-4.19.4-py3-none-any.whl" "weaviate.connect.v4.ConnectionAsync.connect"
python inspect_ai_wheel.py "weaviate_client-4.20.0-py3-none-any.whl" "weaviate.connect.v4.ConnectionAsync.connect"
```

[PyPI · 4.19.4 · 2026-02-18](https://pypi.org/project/weaviate-client/4.19.4/#files) · [PyPI · 4.20.0 · 2026-02-24](https://pypi.org/project/weaviate-client/4.20.0/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`weaviate.connect.v4.ConnectionAsync.connect` 在 4.20.0 新增了 `force`，并给它留了默认值。我的第一条测试会沿用 4.19.4 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 4.20.0 调用 `connect` 时，省略 `force` 会取什么值？你准备拿哪一项结果和 4.19.4 对照？
