---
title: "txtai 9.12.0 · APIFactory.get 增加显式参数 path"
description: "对照 txtai 的 9.11.0 和 9.12.0 两份 Python 发行文件，APIFactory.get 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/txtai/9.12.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 9.11.0 到 9.12.0 的变化

从 9.11.0 升到 9.12.0 时，先看 `txtai.api.factory.APIFactory.get` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `path`, `base`
- 旧版单有的形参 · `api`
- 新增无默认值项 · `path`
- 旧版单有的无默认值项 · `api`

## 对照发行文件

对照对象是 `txtai-9.11.0-py3-none-any.whl` 与 `txtai-9.12.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "txtai-9.11.0-py3-none-any.whl" "txtai.api.factory.APIFactory.get"
python inspect_ai_wheel.py "txtai-9.12.0-py3-none-any.whl" "txtai.api.factory.APIFactory.get"
```

[PyPI · 9.11.0 · 2026-07-01](https://pypi.org/project/txtai/9.11.0/#files) · [PyPI · 9.12.0 · 2026-07-30](https://pypi.org/project/txtai/9.12.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 9.11.0 上跑通过的 `get` 调用。把原参数按 9.12.0 的签名绑定一次，查清 `path` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`txtai.api.factory.APIFactory.get` 在 9.12.0 要求提供 `path`，而 9.11.0 里的 `api` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `txtai.api.factory.APIFactory.get` 的参数？从 9.11.0 升到 9.12.0 后，怎样用一次测试查明 `path` 是否仍由这一层决定？
