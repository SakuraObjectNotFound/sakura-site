---
title: "pymilvus 2.6.8 · search_result.apply_valid_data 移除显式参数 start"
description: "对照 pymilvus 的 2.6.7 和 2.6.8 两份 Python 发行文件，search_result.apply_valid_data 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/pymilvus/2.6.8/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.6.7 到 2.6.8 的变化

从 2.6.7 升到 2.6.8 时，先看 `pymilvus.client.search_result.apply_valid_data` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `start`, `end`
- 旧版单有的无默认值项 · `start`, `end`

## 对照发行文件

对照对象是 `pymilvus-2.6.7-py3-none-any.whl` 与 `pymilvus-2.6.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pymilvus-2.6.7-py3-none-any.whl" "pymilvus.client.search_result.apply_valid_data"
python inspect_ai_wheel.py "pymilvus-2.6.8-py3-none-any.whl" "pymilvus.client.search_result.apply_valid_data"
```

[PyPI · 2.6.7 · 2026-01-26](https://pypi.org/project/pymilvus/2.6.7/#files) · [PyPI · 2.6.8 · 2026-01-29](https://pypi.org/project/pymilvus/2.6.8/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `start`，挑一个具体的值，沿着封装层追到 `apply_valid_data`。在 2.6.7 和 2.6.8 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

升级到 `pymilvus 2.6.8` 时，我会先在配置字典里找 `start`。`pymilvus.client.search_result.apply_valid_data` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `pymilvus.client.search_result.apply_valid_data` 的参数？从 2.6.7 升到 2.6.8 后，怎样用一次测试查明 `start` 是否仍由这一层决定？
