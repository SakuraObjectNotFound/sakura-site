---
title: "albucore 0.2.15 · remap3d.remap3d 的新定义"
description: "逐项比对 albucore 0.2.14 与 0.2.15 的 Python 源文件，本次记录定位到 remap3d.remap3d。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://pypi.org/project/albucore/0.2.15/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.2.14 到 0.2.15 的变化

在扫描到的源码中，`albucore.remap3d.remap3d` 的定义出现于 0.2.15，另一份 wheel 中同一路径没有对应定义。

显式形参：`volume`, `sampling_grid`, `interpolation`, `border_mode`, `border_value`

其中没有默认值的形参为 `volume`, `sampling_grid`。

## 对照发行文件

对照对象是 `albucore-0.2.14-py3-none-any.whl` 与 `albucore-0.2.15-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "albucore-0.2.14-py3-none-any.whl" "albucore.remap3d.remap3d"
python inspect_ai_wheel.py "albucore-0.2.15-py3-none-any.whl" "albucore.remap3d.remap3d"
```

[PyPI · 0.2.14 · 2026-08-24](https://pypi.org/project/albucore/0.2.14/#files) · [PyPI · 0.2.15 · 2026-08-25](https://pypi.org/project/albucore/0.2.15/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

在 0.2.15 的源码里，`albucore.remap3d.remap3d` 是同步定义。0.2.14 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.2.14 和 0.2.15，你会在哪一步检查 `remap3d` 是否可用？
