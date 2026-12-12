---
title: "together 3.0.0 · EndpointsResource.retrieve 增加显式参数 id"
description: "对照 together 的 2.42.0 和 3.0.0 两份 Python 发行文件，EndpointsResource.retrieve 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/together/3.0.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.42.0 到 3.0.0 的变化

从 2.42.0 升到 3.0.0 时，先看 `together.resources.endpoints.endpoints.EndpointsResource.retrieve` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `id`, `project_id`
- 旧版单有的形参 · `endpoint_id`
- 新增无默认值项 · `id`
- 旧版单有的无默认值项 · `endpoint_id`

## 对照发行文件

对照对象是 `together-2.42.0-py3-none-any.whl` 与 `together-3.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "together-2.42.0-py3-none-any.whl" "together.resources.endpoints.endpoints.EndpointsResource.retrieve"
python inspect_ai_wheel.py "together-3.0.0-py3-none-any.whl" "together.resources.endpoints.endpoints.EndpointsResource.retrieve"
```

[PyPI · 2.42.0 · 2026-10-18](https://pypi.org/project/together/2.42.0/#files) · [PyPI · 3.0.0 · 2026-10-22](https://pypi.org/project/together/3.0.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.42.0 上跑通过的 `retrieve` 调用。把原参数按 3.0.0 的签名绑定一次，查清 `id` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`together.resources.endpoints.endpoints.EndpointsResource.retrieve` 在 3.0.0 要求提供 `id`，而 2.42.0 里的 `endpoint_id` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `together.resources.endpoints.endpoints.EndpointsResource.retrieve` 的参数？从 2.42.0 升到 3.0.0 后，怎样用一次测试查明 `id` 是否仍由这一层决定？
