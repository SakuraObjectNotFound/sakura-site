---
title: "weaviate-client 4.21.2 · packaging 的依赖声明有变化"
description: "对照 weaviate-client 4.21.0 与 4.21.2 的发行元数据，检查 packaging 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-29", "source": "https://pypi.org/project/weaviate-client/4.21.2/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.21.0 到 4.21.2 的变化

先在部署用的锁文件里找到 `packaging`，记下实际锁定的版本，再对照 4.21.0 和 4.21.2 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | packaging 的声明 |
|---|---|
| 4.21.0 | 未列入直接依赖 |
| 4.21.2 | `>=21.0` |

## 对照发行文件

对照对象是 `weaviate_client-4.21.0-py3-none-any.whl` 与 `weaviate_client-4.21.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "weaviate_client-4.21.0-py3-none-any.whl"
python inspect_ai_wheel.py "weaviate_client-4.21.2-py3-none-any.whl"
```

[PyPI · 4.21.0 · 2026-04-23](https://pypi.org/project/weaviate-client/4.21.0/#files) · [PyPI · 4.21.2 · 2026-05-29](https://pypi.org/project/weaviate-client/4.21.2/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会把项目锁文件里的 packaging 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

在你的项目里，哪个包对 `packaging` 的版本限制最严？升级后，解析器会选中哪个版本？
