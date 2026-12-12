---
title: "albucore 0.2.18 · pad3d.pad3d 的新定义"
description: "逐项比对 albucore 0.2.16 与 0.2.18 的 Python 源文件，本次记录定位到 pad3d.pad3d。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-09-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-06", "source": "https://pypi.org/project/albucore/0.2.18/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.2.16 到 0.2.18 的变化

在扫描到的源码中，`albucore.pad3d.pad3d` 的定义出现于 0.2.18，另一份 wheel 中同一路径没有对应定义。

显式形参：`volume`, `padding`, `value`

其中没有默认值的形参为 `volume`, `padding`。

## 对照发行文件

对照对象是 `albucore-0.2.16-py3-none-any.whl` 与 `albucore-0.2.18-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "albucore-0.2.16-py3-none-any.whl" "albucore.pad3d.pad3d"
python inspect_ai_wheel.py "albucore-0.2.18-py3-none-any.whl" "albucore.pad3d.pad3d"
```

[PyPI · 0.2.16 · 2026-08-28](https://pypi.org/project/albucore/0.2.16/#files) · [PyPI · 0.2.18 · 2026-09-06](https://pypi.org/project/albucore/0.2.18/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

在 0.2.18 的源码里，`albucore.pad3d.pad3d` 是同步定义。0.2.16 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.2.16 和 0.2.18，你会在哪一步检查 `pad3d` 是否可用？
