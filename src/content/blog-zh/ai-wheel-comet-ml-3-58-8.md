---
title: "comet-ml 3.58.8 · model_helpers.download_s3_model_asset 增加显式参数 download_options"
description: "签名变长了一点，调用时要不要多写一项？model_helpers.download_s3_model_asset 在 comet-ml 3.58.8 明列了 download_options，3.58.7 的签名没列这一项。"
pubDate: 2026-10-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-08", "source": "https://pypi.org/project/comet-ml/3.58.8/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.58.7 到 3.58.8 的变化

从 3.58.7 升到 3.58.8 时，先看 `comet_ml.api_objects.model.model_helpers.download_s3_model_asset` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `download_options`, `parts_pool`

## 对照发行文件

对照对象是 `comet_ml-3.58.7-py3-none-any.whl` 与 `comet_ml-3.58.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "comet_ml-3.58.7-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
python inspect_ai_wheel.py "comet_ml-3.58.8-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
```

[PyPI · 3.58.7 · 2026-09-24](https://pypi.org/project/comet-ml/3.58.7/#files) · [PyPI · 3.58.8 · 2026-10-08](https://pypi.org/project/comet-ml/3.58.8/#files)

## 在项目里做一次回归测试

保留一条在 3.58.7 下通过的 `download_s3_model_asset` 调用，原样放到 3.58.8 里跑一遍。再按新签名给 `download_options` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`comet_ml.api_objects.model.model_helpers.download_s3_model_asset` 在 3.58.8 新增了 `download_options`，并给它留了默认值。我的第一条测试会沿用 3.58.7 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `comet_ml.api_objects.model.model_helpers.download_s3_model_asset` 的参数？从 3.58.7 升到 3.58.8 后，怎样用一次测试查明 `download_options` 是否仍由这一层决定？
