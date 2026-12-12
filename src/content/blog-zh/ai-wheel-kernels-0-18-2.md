---
title: "kernels 0.18.2 · layer.kernelize_layer 增加显式参数 device_index"
description: "对照 kernels 的 0.17.3 和 0.18.2 两份 Python 发行文件，layer.kernelize_layer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-09", "source": "https://pypi.org/project/kernels/0.18.2/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.17.3 到 0.18.2 的变化

从 0.17.3 升到 0.18.2 时，先看 `kernels.layer.layer.kernelize_layer` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `device_index`

## 对照发行文件

对照对象是 `kernels-0.17.3-cp314-cp314t-win32.whl` 与 `kernels-0.18.2-cp314-cp314t-win32.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "kernels-0.17.3-cp314-cp314t-win32.whl" "kernels.layer.layer.kernelize_layer"
python inspect_ai_wheel.py "kernels-0.18.2-cp314-cp314t-win32.whl" "kernels.layer.layer.kernelize_layer"
```

[PyPI · 0.17.3 · 2026-11-03](https://pypi.org/project/kernels/0.17.3/#files) · [PyPI · 0.18.2 · 2026-11-09](https://pypi.org/project/kernels/0.18.2/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`kernels.layer.layer.kernelize_layer` 在 0.18.2 新增了 `device_index`，并给它留了默认值。我的第一条测试会沿用 0.17.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.18.2 调用 `kernelize_layer` 时，省略 `device_index` 会取什么值？你准备拿哪一项结果和 0.17.3 对照？
