---
title: "supervision 0.28.0 · internal.format_warning 增加显式参数 message"
description: "对照 supervision 的 0.27.0 和 0.28.0 两份 Python 发行文件，internal.format_warning 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/supervision/0.28.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.27.0 到 0.28.0 的变化

从 0.27.0 升到 0.28.0 时，先看 `supervision.utils.internal.format_warning` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `message`
- 旧版单有的形参 · `msg`
- 新增无默认值项 · `message`
- 旧版单有的无默认值项 · `msg`

## 对照发行文件

对照对象是 `supervision-0.27.0-py3-none-any.whl` 与 `supervision-0.28.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "supervision-0.27.0-py3-none-any.whl" "supervision.utils.internal.format_warning"
python inspect_ai_wheel.py "supervision-0.28.0-py3-none-any.whl" "supervision.utils.internal.format_warning"
```

[PyPI · 0.27.0 · 2025-11-16](https://pypi.org/project/supervision/0.27.0/#files) · [PyPI · 0.28.0 · 2026-04-30](https://pypi.org/project/supervision/0.28.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.27.0 上跑通过的 `format_warning` 调用。把原参数按 0.28.0 的签名绑定一次，查清 `message` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`supervision.utils.internal.format_warning` 在 0.28.0 要求提供 `message`，而 0.27.0 里的 `msg` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `supervision.utils.internal.format_warning` 的参数？从 0.27.0 升到 0.28.0 后，怎样用一次测试查明 `message` 是否仍由这一层决定？
