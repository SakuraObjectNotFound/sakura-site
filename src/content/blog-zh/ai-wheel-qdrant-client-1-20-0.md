---
title: "qdrant-client 1.20.0 · QdrantClient.get_optimizations 增加显式参数 with_"
description: "对照 qdrant-client 的 1.19.1 和 1.20.0 两份 Python 发行文件，QdrantClient.get_optimizations 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/qdrant-client/1.20.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
---

## 发行包里改了什么

在 `qdrant_client.qdrant_client.QdrantClient.get_optimizations` 的定义位置，可以看到这些差异。

- 新增形参 · `with_`

## 如何复核

对照对象是 `qdrant_client-1.19.1-py3-none-any.whl` 与 `qdrant_client-1.20.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "qdrant_client-1.19.1-py3-none-any.whl" "qdrant_client.qdrant_client.QdrantClient.get_optimizations"
python inspect_ai_wheel.py "qdrant_client-1.20.0-py3-none-any.whl" "qdrant_client.qdrant_client.QdrantClient.get_optimizations"
```

[PyPI · 1.19.1 · 2026-09-16](https://pypi.org/project/qdrant-client/1.19.1/#files) · [PyPI · 1.20.0 · 2026-10-22](https://pypi.org/project/qdrant-client/1.20.0/#files)

## 留给应用的一项回归练习

固定一小批输入与随机种子，保存批次顺序和首轮输出；复跑时先检查输入顺序再比较结果。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `with_` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

两个版本用到了同一批记录时，如何确认遍历顺序也相同？
