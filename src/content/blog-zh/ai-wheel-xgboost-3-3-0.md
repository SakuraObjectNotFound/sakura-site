---
title: "xgboost 3.3.0 · dask.make_categorical 增加显式参数 n_targets"
description: "对照 xgboost 的 3.2.0 和 3.3.0 两份 Python 发行文件，dask.make_categorical 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/xgboost/3.3.0/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.2.0 到 3.3.0 的变化

从 3.2.0 升到 3.3.0 时，先看 `xgboost.testing.dask.make_categorical` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `n_targets`

## 对照发行文件

对照对象是 `xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl` 与 `xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl" "xgboost.testing.dask.make_categorical"
python inspect_ai_wheel.py "xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl" "xgboost.testing.dask.make_categorical"
```

[PyPI · 3.2.0 · 2026-02-10](https://pypi.org/project/xgboost/3.2.0/#files) · [PyPI · 3.3.0 · 2026-06-17](https://pypi.org/project/xgboost/3.3.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `n_targets` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 3.3.0 调用 `make_categorical` 时，省略 `n_targets` 会取什么值？你准备拿哪一项结果和 3.2.0 对照？
