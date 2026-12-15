---
title: "supervision 0.33.0 · Detections.with_soft_nms 增加显式参数 overlap_metric"
description: "两份 wheel 摊在桌上，多出来的座位留给了谁？Detections.with_soft_nms 在 supervision 0.33.0 明列了 overlap_metric，0.32.3 的签名没列这一项。"
pubDate: 2026-12-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-06", "source": "https://pypi.org/project/supervision/0.33.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.32.3 到 0.33.0 的变化

从 0.32.3 升到 0.33.0 时，先看 `supervision.detection.core.Detections.with_soft_nms` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `overlap_metric`, `overlap_on`

## 对照发行文件

对照对象是 `supervision-0.32.3-py3-none-any.whl` 与 `supervision-0.33.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "supervision-0.32.3-py3-none-any.whl" "supervision.detection.core.Detections.with_soft_nms"
python inspect_ai_wheel.py "supervision-0.33.0-py3-none-any.whl" "supervision.detection.core.Detections.with_soft_nms"
```

[PyPI · 0.32.3 · 2026-11-26](https://pypi.org/project/supervision/0.32.3/#files) · [PyPI · 0.33.0 · 2026-12-06](https://pypi.org/project/supervision/0.33.0/#files)

## 在项目里做一次回归测试

保留一条在 0.32.3 下通过的 `with_soft_nms` 调用，原样放到 0.33.0 里跑一遍。再按新签名给 `overlap_metric` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`supervision.detection.core.Detections.with_soft_nms` 在 0.33.0 新增了 `overlap_metric`，并给它留了默认值。我的第一条测试会沿用 0.32.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `supervision.detection.core.Detections.with_soft_nms` 的参数？从 0.32.3 升到 0.33.0 后，怎样用一次测试查明 `overlap_metric` 是否仍由这一层决定？
