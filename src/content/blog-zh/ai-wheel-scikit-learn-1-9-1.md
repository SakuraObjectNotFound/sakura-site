---
title: "scikit-learn 1.9.1 · linalg.eig 的新定义"
description: "逐项比对 scikit-learn 1.9.0 与 1.9.1 的 Python 源文件，本次记录定位到 linalg.eig。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-09-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-10", "source": "https://pypi.org/project/scikit-learn/1.9.1/#files", "publisher": "scikit-learn · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`sklearn.externals.array_api_compat.numpy.linalg.eig` 的定义出现于 1.9.1，另一份 wheel 中同一路径没有对应定义。

显式形参：`x`

其中没有默认值的形参为 `x`.

## 如何复核

对照对象是 `scikit_learn-1.9.0-cp313-cp313-win_arm64.whl` 与 `scikit_learn-1.9.1-cp313-cp313-win_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "scikit_learn-1.9.0-cp313-cp313-win_arm64.whl" "sklearn.externals.array_api_compat.numpy.linalg.eig"
python inspect_ai_wheel.py "scikit_learn-1.9.1-cp313-cp313-win_arm64.whl" "sklearn.externals.array_api_compat.numpy.linalg.eig"
```

[PyPI · 1.9.0 · 2026-06-02](https://pypi.org/project/scikit-learn/1.9.0/#files) · [PyPI · 1.9.1 · 2026-09-10](https://pypi.org/project/scikit-learn/1.9.1/#files)

## 留给应用的一项回归练习

准备空结果与两页结果各一份，在本地样例里记录返回条数、次序以及终止条件。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会先查应用里谁引用了 `eig`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

第二页没有记录时，调用方用哪个信号决定结束？
