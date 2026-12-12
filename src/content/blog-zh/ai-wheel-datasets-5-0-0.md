---
title: "datasets 5.0.0 · json.parse_traces_info 增加显式参数 trace_events"
description: "对照 datasets 的 4.8.5 和 5.0.0 两份 Python 发行文件，json.parse_traces_info 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-05", "source": "https://pypi.org/project/datasets/5.0.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.8.5 到 5.0.0 的变化

从 4.8.5 升到 5.0.0 时，先看 `datasets.packaged_modules.json.json.parse_traces_info` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `trace_events`
- 旧版单有的形参 · `traces`
- 新增无默认值项 · `trace_events`
- 旧版单有的无默认值项 · `traces`

## 对照发行文件

对照对象是 `datasets-4.8.5-py3-none-any.whl` 与 `datasets-5.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "datasets-4.8.5-py3-none-any.whl" "datasets.packaged_modules.json.json.parse_traces_info"
python inspect_ai_wheel.py "datasets-5.0.0-py3-none-any.whl" "datasets.packaged_modules.json.json.parse_traces_info"
```

[PyPI · 4.8.5 · 2026-04-27](https://pypi.org/project/datasets/4.8.5/#files) · [PyPI · 5.0.0 · 2026-06-05](https://pypi.org/project/datasets/5.0.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 4.8.5 上跑通过的 `parse_traces_info` 调用。把原参数按 5.0.0 的签名绑定一次，查清 `trace_events` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`datasets.packaged_modules.json.json.parse_traces_info` 在 5.0.0 要求提供 `trace_events`，而 4.8.5 里的 `traces` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `datasets.packaged_modules.json.json.parse_traces_info` 的参数？从 4.8.5 升到 5.0.0 后，怎样用一次测试查明 `trace_events` 是否仍由这一层决定？
