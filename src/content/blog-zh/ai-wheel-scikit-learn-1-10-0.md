---
title: "scikit-learn 1.10.0 · estimator_checks.check_array_api_input 增加显式参数 X_ns_and_device"
description: "对照 scikit-learn 的 1.9.1 和 1.10.0 两份 Python 发行文件，estimator_checks.check_array_api_input 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/scikit-learn/1.10.0/#files", "publisher": "scikit-learn · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `sklearn.utils.estimator_checks.check_array_api_input` 的定义位置，可以看到这些差异。

- 新增形参 · `X_ns_and_device`, `other_ns_and_device`, `check_name`
- 旧版单有的形参 · `array_namespace`, `device_name`
- 新增无默认值项 · `X_ns_and_device`
- 旧版单有的无默认值项 · `array_namespace`

## 如何复核

对照对象是 `scikit_learn-1.9.1-cp313-cp313-win_arm64.whl` 与 `scikit_learn-1.10.0-cp313-cp313-win_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "scikit_learn-1.9.1-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
python inspect_ai_wheel.py "scikit_learn-1.10.0-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
```

[PyPI · 1.9.1 · 2026-09-10](https://pypi.org/project/scikit-learn/1.9.1/#files) · [PyPI · 1.10.0 · 2026-12-09](https://pypi.org/project/scikit-learn/1.10.0/#files)

## 留给应用的一项回归练习

准备空结果与两页结果各一份，在本地样例里记录返回条数、次序以及终止条件。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会在记录里单列 `X_ns_and_device` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

第二页没有记录时，调用方用哪个信号决定结束？
