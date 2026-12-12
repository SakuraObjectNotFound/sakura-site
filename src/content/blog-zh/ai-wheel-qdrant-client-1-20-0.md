---
title: "qdrant-client 1.20.0 · QdrantClient.get_optimizations 增加显式参数 with_"
description: "对照 qdrant-client 的 1.19.1 和 1.20.0 两份 Python 发行文件，QdrantClient.get_optimizations 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/qdrant-client/1.20.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.19.1 到 1.20.0 的变化

从 1.19.1 升到 1.20.0 时，先看 `qdrant_client.qdrant_client.QdrantClient.get_optimizations` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `with_`

## 对照发行文件

对照对象是 `qdrant_client-1.19.1-py3-none-any.whl` 与 `qdrant_client-1.20.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "qdrant_client-1.19.1-py3-none-any.whl" "qdrant_client.qdrant_client.QdrantClient.get_optimizations"
python inspect_ai_wheel.py "qdrant_client-1.20.0-py3-none-any.whl" "qdrant_client.qdrant_client.QdrantClient.get_optimizations"
```

[PyPI · 1.19.1 · 2026-09-16](https://pypi.org/project/qdrant-client/1.19.1/#files) · [PyPI · 1.20.0 · 2026-10-22](https://pypi.org/project/qdrant-client/1.20.0/#files)

## 在项目里做一次回归测试

保留一条在 1.19.1 下通过的 `get_optimizations` 调用，原样放到 1.20.0 里跑一遍。再按新签名给 `with_` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `with_` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.20.0 调用 `get_optimizations` 时，省略 `with_` 会取什么值？你准备拿哪一项结果和 1.19.1 对照？
