---
title: "weaviate-client 4.23.1 · GenerativeConfig.cohere 增加显式参数 frequency_penalty"
description: "老版本和新文档同桌时，这个名字值得圈出来。从 weaviate-client 4.23.0 升到 4.23.1，frequency_penalty 出现在 GenerativeConfig.cohere 的显式形参里。"
pubDate: 2026-09-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-07", "source": "https://pypi.org/project/weaviate-client/4.23.1/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.23.0 到 4.23.1 的变化

从 4.23.0 升到 4.23.1 时，先看 `weaviate.collections.classes.generative.GenerativeConfig.cohere` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `frequency_penalty`

## 对照发行文件

对照对象是 `weaviate_client-4.23.0-py3-none-any.whl` 与 `weaviate_client-4.23.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "weaviate_client-4.23.0-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.cohere"
python inspect_ai_wheel.py "weaviate_client-4.23.1-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.cohere"
```

[PyPI · 4.23.0 · 2026-08-13](https://pypi.org/project/weaviate-client/4.23.0/#files) · [PyPI · 4.23.1 · 2026-09-07](https://pypi.org/project/weaviate-client/4.23.1/#files)

## 在项目里做一次回归测试

保留一条在 4.23.0 下通过的 `cohere` 调用，原样放到 4.23.1 里跑一遍。再按新签名给 `frequency_penalty` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`weaviate.collections.classes.generative.GenerativeConfig.cohere` 在 4.23.1 新增了 `frequency_penalty`，并给它留了默认值。我的第一条测试会沿用 4.23.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 4.23.1 调用 `cohere` 时，省略 `frequency_penalty` 会取什么值？你准备拿哪一项结果和 4.23.0 对照？
