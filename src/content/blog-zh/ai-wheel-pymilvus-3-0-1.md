---
title: "pymilvus 3.0.1 · MilvusClient.search 增加显式参数 function_chains"
description: "MilvusClient.search 在 pymilvus 3.0.1 明列了 function_chains，2.6.17 的签名没列这一项。只看包名看不出这点变化，放大到函数签名试试。"
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/pymilvus/3.0.1/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.6.17 到 3.0.1 的变化

从 2.6.17 升到 3.0.1 时，先看 `pymilvus.milvus_client.milvus_client.MilvusClient.search` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `function_chains`, `search_aggregation`

## 对照发行文件

对照对象是 `pymilvus-2.6.17-py3-none-any.whl` 与 `pymilvus-3.0.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pymilvus-2.6.17-py3-none-any.whl" "pymilvus.milvus_client.milvus_client.MilvusClient.search"
python inspect_ai_wheel.py "pymilvus-3.0.1-py3-none-any.whl" "pymilvus.milvus_client.milvus_client.MilvusClient.search"
```

[PyPI · 2.6.17 · 2026-07-17](https://pypi.org/project/pymilvus/2.6.17/#files) · [PyPI · 3.0.1 · 2026-07-29](https://pypi.org/project/pymilvus/3.0.1/#files)

## 在项目里做一次回归测试

保留一条在 2.6.17 下通过的 `search` 调用，原样放到 3.0.1 里跑一遍。再按新签名给 `function_chains` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`pymilvus.milvus_client.milvus_client.MilvusClient.search` 在 3.0.1 新增了 `function_chains`，并给它留了默认值。我的第一条测试会沿用 2.6.17 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `pymilvus.milvus_client.milvus_client.MilvusClient.search` 的参数？从 2.6.17 升到 3.0.1 后，怎样用一次测试查明 `function_chains` 是否仍由这一层决定？
