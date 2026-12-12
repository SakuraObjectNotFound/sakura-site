---
title: "lightgbm 4.7.0 · LGBMModel.fit 增加显式参数 eval_X"
description: "对照 lightgbm 的 4.6.0 和 4.7.0 两份 Python 发行文件，LGBMModel.fit 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-18", "source": "https://pypi.org/project/lightgbm/4.7.0/#files", "publisher": "lightgbm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.6.0 到 4.7.0 的变化

从 4.6.0 升到 4.7.0 时，先看 `lightgbm.sklearn.LGBMModel.fit` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `eval_X`, `eval_y`

## 对照发行文件

对照对象是 `lightgbm-4.6.0-py3-none-win_amd64.whl` 与 `lightgbm-4.7.0-py3-none-win_amd64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "lightgbm-4.6.0-py3-none-win_amd64.whl" "lightgbm.sklearn.LGBMModel.fit"
python inspect_ai_wheel.py "lightgbm-4.7.0-py3-none-win_amd64.whl" "lightgbm.sklearn.LGBMModel.fit"
```

[PyPI · 4.6.0 · 2025-02-15](https://pypi.org/project/lightgbm/4.6.0/#files) · [PyPI · 4.7.0 · 2026-07-18](https://pypi.org/project/lightgbm/4.7.0/#files)

## 在项目里做一次回归测试

保留一条在 4.6.0 下通过的 `fit` 调用，原样放到 4.7.0 里跑一遍。再按新签名给 `eval_X` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`lightgbm.sklearn.LGBMModel.fit` 在 4.7.0 新增了 `eval_X`，并给它留了默认值。我的第一条测试会沿用 4.6.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `lightgbm.sklearn.LGBMModel.fit` 的参数？从 4.6.0 升到 4.7.0 后，怎样用一次测试查明 `eval_X` 是否仍由这一层决定？
