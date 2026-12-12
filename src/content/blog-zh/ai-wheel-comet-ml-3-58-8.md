---
title: "comet-ml 3.58.8 · model_helpers.download_s3_model_asset 增加显式参数 download_options"
description: "对照 comet-ml 的 3.58.7 和 3.58.8 两份 Python 发行文件，model_helpers.download_s3_model_asset 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "comet_ml-3.58.7-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
python inspect_ai_wheel.py "comet_ml-3.58.8-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
```

[PyPI · 3.58.7 · 2026-09-24](https://pypi.org/project/comet-ml/3.58.7/#files) · [PyPI · 3.58.8 · 2026-10-08](https://pypi.org/project/comet-ml/3.58.8/#files)

## 在项目里做一次回归测试

保留一条在 3.58.7 下通过的 `download_s3_model_asset` 调用，原样放到 3.58.8 里跑一遍。再按新签名给 `download_options` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `download_options` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 3.58.8 调用 `download_s3_model_asset` 时，省略 `download_options` 会取什么值？你准备拿哪一项结果和 3.58.7 对照？
