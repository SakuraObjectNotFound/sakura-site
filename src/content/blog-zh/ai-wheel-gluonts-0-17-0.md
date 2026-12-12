---
title: "gluonts 0.17.0 · forecast_generator.log_once 增加显式参数 level"
description: "对照 gluonts 的 0.16.3 和 0.17.0 两份 Python 发行文件，forecast_generator.log_once 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/gluonts/0.17.0/#files", "publisher": "gluonts · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.16.3 到 0.17.0 的变化

从 0.16.3 升到 0.17.0 时，先看 `gluonts.model.forecast_generator.log_once` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `level`

## 对照发行文件

对照对象是 `gluonts-0.16.3-py3-none-any.whl` 与 `gluonts-0.17.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "gluonts-0.16.3-py3-none-any.whl" "gluonts.model.forecast_generator.log_once"
python inspect_ai_wheel.py "gluonts-0.17.0-py3-none-any.whl" "gluonts.model.forecast_generator.log_once"
```

[PyPI · 0.16.3 · 2026-06-29](https://pypi.org/project/gluonts/0.16.3/#files) · [PyPI · 0.17.0 · 2026-07-31](https://pypi.org/project/gluonts/0.17.0/#files)

## 在项目里做一次回归测试

保留一条在 0.16.3 下通过的 `log_once` 调用，原样放到 0.17.0 里跑一遍。再按新签名给 `level` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`gluonts.model.forecast_generator.log_once` 在 0.17.0 新增了 `level`，并给它留了默认值。我的第一条测试会沿用 0.16.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.17.0 调用 `log_once` 时，省略 `level` 会取什么值？你准备拿哪一项结果和 0.16.3 对照？
