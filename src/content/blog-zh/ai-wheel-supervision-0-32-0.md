---
title: "supervision 0.32.0 · coco.load_coco_annotations 增加显式参数 mask_rasterizer"
description: "对照 supervision 的 0.31.7 和 0.32.0 两份 Python 发行文件，coco.load_coco_annotations 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-18", "source": "https://pypi.org/project/supervision/0.32.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.31.7 到 0.32.0 的变化

从 0.31.7 升到 0.32.0 时，先看 `supervision.dataset.formats.coco.load_coco_annotations` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `mask_rasterizer`

## 对照发行文件

对照对象是 `supervision-0.31.7-py3-none-any.whl` 与 `supervision-0.32.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "supervision-0.31.7-py3-none-any.whl" "supervision.dataset.formats.coco.load_coco_annotations"
python inspect_ai_wheel.py "supervision-0.32.0-py3-none-any.whl" "supervision.dataset.formats.coco.load_coco_annotations"
```

[PyPI · 0.31.7 · 2026-11-11](https://pypi.org/project/supervision/0.31.7/#files) · [PyPI · 0.32.0 · 2026-11-18](https://pypi.org/project/supervision/0.32.0/#files)

## 在项目里做一次回归测试

保留一条在 0.31.7 下通过的 `load_coco_annotations` 调用，原样放到 0.32.0 里跑一遍。再按新签名给 `mask_rasterizer` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `mask_rasterizer` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.32.0 调用 `load_coco_annotations` 时，省略 `mask_rasterizer` 会取什么值？你准备拿哪一项结果和 0.31.7 对照？
