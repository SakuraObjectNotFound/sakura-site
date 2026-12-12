---
title: "elasticsearch-haystack 6.4.0 · ElasticsearchDocumentStore.get_metadata_field_unique_values 增加显式参数 from_"
description: "对照 elasticsearch-haystack 的 6.3.0 和 6.4.0 两份 Python 发行文件，ElasticsearchDocumentStore.get_metadata_field_unique_values 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-01", "source": "https://pypi.org/project/elasticsearch-haystack/6.4.0/#files", "publisher": "elasticsearch-haystack · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 6.3.0 到 6.4.0 的变化

从 6.3.0 升到 6.4.0 时，先看 `haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.get_metadata_field_unique_values` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `from_`, `filters`
- 旧版单有的形参 · `after`

## 对照发行文件

对照对象是 `elasticsearch_haystack-6.3.0-py3-none-any.whl` 与 `elasticsearch_haystack-6.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "elasticsearch_haystack-6.3.0-py3-none-any.whl" "haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.get_metadata_field_unique_values"
python inspect_ai_wheel.py "elasticsearch_haystack-6.4.0-py3-none-any.whl" "haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.get_metadata_field_unique_values"
```

[PyPI · 6.3.0 · 2026-07-22](https://pypi.org/project/elasticsearch-haystack/6.3.0/#files) · [PyPI · 6.4.0 · 2026-09-01](https://pypi.org/project/elasticsearch-haystack/6.4.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `after`，挑一个具体的值，沿着封装层追到 `get_metadata_field_unique_values`。在 6.3.0 和 6.4.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `from_` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 6.4.0 里重放一次 `get_metadata_field_unique_values` 调用，参数 `after` 最终去了哪里？把外层封装也一起查一遍。
