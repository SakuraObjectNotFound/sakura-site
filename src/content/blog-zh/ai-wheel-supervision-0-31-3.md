---
title: "supervision 0.31.3 · yolo.save_yolo_annotations 增加显式参数 ignore_crowd"
description: "对照 supervision 的 0.31.2 和 0.31.3 两份 Python 发行文件，yolo.save_yolo_annotations 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/supervision/0.31.3/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.31.2 到 0.31.3 的变化

从 0.31.2 升到 0.31.3 时，先看 `supervision.dataset.formats.yolo.save_yolo_annotations` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `ignore_crowd`, `merge_segments`

## 对照发行文件

对照对象是 `supervision-0.31.2-py3-none-any.whl` 与 `supervision-0.31.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "supervision-0.31.2-py3-none-any.whl" "supervision.dataset.formats.yolo.save_yolo_annotations"
python inspect_ai_wheel.py "supervision-0.31.3-py3-none-any.whl" "supervision.dataset.formats.yolo.save_yolo_annotations"
```

[PyPI · 0.31.2 · 2026-10-24](https://pypi.org/project/supervision/0.31.2/#files) · [PyPI · 0.31.3 · 2026-10-28](https://pypi.org/project/supervision/0.31.3/#files)

## 在项目里做一次回归测试

保留一条在 0.31.2 下通过的 `save_yolo_annotations` 调用，原样放到 0.31.3 里跑一遍。再按新签名给 `ignore_crowd` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`supervision.dataset.formats.yolo.save_yolo_annotations` 在 0.31.3 新增了 `ignore_crowd`，并给它留了默认值。我的第一条测试会沿用 0.31.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `supervision.dataset.formats.yolo.save_yolo_annotations` 的参数？从 0.31.2 升到 0.31.3 后，怎样用一次测试查明 `ignore_crowd` 是否仍由这一层决定？
