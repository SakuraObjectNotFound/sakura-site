---
title: "haystack-ai 3.2.0 · logging.bound_event_dict_values 的新定义"
description: "逐项比对 haystack-ai 3.1.1 与 3.2.0 的 Python 源文件，本次记录定位到 logging.bound_event_dict_values。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/haystack-ai/3.2.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.1.1 到 3.2.0 的变化

在扫描到的源码中，`haystack.logging.bound_event_dict_values` 的定义出现于 3.2.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`_`, `__`, `event_dict`

其中没有默认值的形参为 `_`, `__`, `event_dict`。

## 对照发行文件

对照对象是 `haystack_ai-3.1.1-py3-none-any.whl` 与 `haystack_ai-3.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "haystack_ai-3.1.1-py3-none-any.whl" "haystack.logging.bound_event_dict_values"
python inspect_ai_wheel.py "haystack_ai-3.2.0-py3-none-any.whl" "haystack.logging.bound_event_dict_values"
```

[PyPI · 3.1.1 · 2026-09-03](https://pypi.org/project/haystack-ai/3.1.1/#files) · [PyPI · 3.2.0 · 2026-09-24](https://pypi.org/project/haystack-ai/3.2.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `bound_event_dict_values`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

在 3.2.0 的源码里，`haystack.logging.bound_event_dict_values` 是同步定义。3.1.1 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 3.1.1 和 3.2.0，你会在哪一步检查 `bound_event_dict_values` 是否可用？
