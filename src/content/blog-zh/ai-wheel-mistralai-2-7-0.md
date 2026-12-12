---
title: "mistralai 2.7.0 · SearchIndexes.set_index_summary 增加显式参数 language"
description: "对照 mistralai 的 2.6.0 和 2.7.0 两份 Python 发行文件，SearchIndexes.set_index_summary 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-17", "source": "https://pypi.org/project/mistralai/2.7.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.6.0 到 2.7.0 的变化

从 2.6.0 升到 2.7.0 时，先看 `mistralai.client.search_indexes.SearchIndexes.set_index_summary` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `language`, `content`, `status`, `translated`
- 旧版单有的形参 · `summary`
- 新增无默认值项 · `language`, `content`, `status`, `translated`
- 旧版单有的无默认值项 · `summary`

## 对照发行文件

对照对象是 `mistralai-2.6.0-py3-none-any.whl` 与 `mistralai-2.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mistralai-2.6.0-py3-none-any.whl" "mistralai.client.search_indexes.SearchIndexes.set_index_summary"
python inspect_ai_wheel.py "mistralai-2.7.0-py3-none-any.whl" "mistralai.client.search_indexes.SearchIndexes.set_index_summary"
```

[PyPI · 2.6.0 · 2026-07-06](https://pypi.org/project/mistralai/2.6.0/#files) · [PyPI · 2.7.0 · 2026-07-17](https://pypi.org/project/mistralai/2.7.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.6.0 上跑通过的 `set_index_summary` 调用。把原参数按 2.7.0 的签名绑定一次，查清 `language` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`mistralai.client.search_indexes.SearchIndexes.set_index_summary` 在 2.7.0 要求提供 `language`，而 2.6.0 里的 `summary` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `mistralai.client.search_indexes.SearchIndexes.set_index_summary` 的参数？从 2.6.0 升到 2.7.0 后，怎样用一次测试查明 `language` 是否仍由这一层决定？
