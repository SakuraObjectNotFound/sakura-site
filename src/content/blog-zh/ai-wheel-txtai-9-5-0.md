---
title: "txtai 9.5.0 · HFTrainer.prepare 增加显式参数 merge"
description: "对照 txtai 的 9.4.1 和 9.5.0 两份 Python 发行文件，HFTrainer.prepare 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-12", "source": "https://pypi.org/project/txtai/9.5.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 9.4.1 到 9.5.0 的变化

从 9.4.1 升到 9.5.0 时，先看 `txtai.pipeline.train.hftrainer.HFTrainer.prepare` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `merge`
- 新增无默认值项 · `merge`

## 对照发行文件

对照对象是 `txtai-9.4.1-py3-none-any.whl` 与 `txtai-9.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "txtai-9.4.1-py3-none-any.whl" "txtai.pipeline.train.hftrainer.HFTrainer.prepare"
python inspect_ai_wheel.py "txtai-9.5.0-py3-none-any.whl" "txtai.pipeline.train.hftrainer.HFTrainer.prepare"
```

[PyPI · 9.4.1 · 2026-01-23](https://pypi.org/project/txtai/9.4.1/#files) · [PyPI · 9.5.0 · 2026-02-12](https://pypi.org/project/txtai/9.5.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 9.4.1 上跑通过的 `prepare` 调用。把原参数按 9.5.0 的签名绑定一次，查清 `merge` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在 `txtai.pipeline.train.hftrainer.HFTrainer.prepare` 的测试里保留一次省略 `merge` 的调用。9.4.1 的签名没有要求提供它，9.5.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `merge`？如果拿不到这个值，调用 `prepare` 的流程应该在哪一步停下来？
