---
title: "weaviate-client 4.21.0 · Configure.inverted_index 增加显式参数 stopword_presets"
description: "对照 weaviate-client 的 4.20.5 和 4.21.0 两份 Python 发行文件，Configure.inverted_index 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-23", "source": "https://pypi.org/project/weaviate-client/4.21.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.20.5 到 4.21.0 的变化

从 4.20.5 升到 4.21.0 时，先看 `weaviate.collections.classes.config.Configure.inverted_index` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `stopword_presets`

## 对照发行文件

对照对象是 `weaviate_client-4.20.5-py3-none-any.whl` 与 `weaviate_client-4.21.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "weaviate_client-4.20.5-py3-none-any.whl" "weaviate.collections.classes.config.Configure.inverted_index"
python inspect_ai_wheel.py "weaviate_client-4.21.0-py3-none-any.whl" "weaviate.collections.classes.config.Configure.inverted_index"
```

[PyPI · 4.20.5 · 2026-04-09](https://pypi.org/project/weaviate-client/4.20.5/#files) · [PyPI · 4.21.0 · 2026-04-23](https://pypi.org/project/weaviate-client/4.21.0/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `stopword_presets` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 4.21.0 调用 `inverted_index` 时，省略 `stopword_presets` 会取什么值？你准备拿哪一项结果和 4.20.5 对照？
