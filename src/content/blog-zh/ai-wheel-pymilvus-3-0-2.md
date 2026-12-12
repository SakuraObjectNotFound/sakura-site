---
title: "pymilvus 3.0.2 · Prepare.get_persistent_segment_info_request 增加显式参数 states"
description: "对照 pymilvus 的 3.0.1 和 3.0.2 两份 Python 发行文件，Prepare.get_persistent_segment_info_request 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/pymilvus/3.0.2/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.0.1 到 3.0.2 的变化

从 3.0.1 升到 3.0.2 时，先看 `pymilvus.client.prepare.Prepare.get_persistent_segment_info_request` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `states`

## 对照发行文件

对照对象是 `pymilvus-3.0.1-py3-none-any.whl` 与 `pymilvus-3.0.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pymilvus-3.0.1-py3-none-any.whl" "pymilvus.client.prepare.Prepare.get_persistent_segment_info_request"
python inspect_ai_wheel.py "pymilvus-3.0.2-py3-none-any.whl" "pymilvus.client.prepare.Prepare.get_persistent_segment_info_request"
```

[PyPI · 3.0.1 · 2026-07-29](https://pypi.org/project/pymilvus/3.0.1/#files) · [PyPI · 3.0.2 · 2026-09-18](https://pypi.org/project/pymilvus/3.0.2/#files)

## 在项目里做一次回归测试

保留一条在 3.0.1 下通过的 `get_persistent_segment_info_request` 调用，原样放到 3.0.2 里跑一遍。再按新签名给 `states` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`pymilvus.client.prepare.Prepare.get_persistent_segment_info_request` 在 3.0.2 新增了 `states`，并给它留了默认值。我的第一条测试会沿用 3.0.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.0.2 调用 `get_persistent_segment_info_request` 时，省略 `states` 会取什么值？你准备拿哪一项结果和 3.0.1 对照？
