---
title: "scikit-learn 1.9.0 · estimator_checks.check_array_api_input 增加显式参数 device_name"
description: "对照 scikit-learn 的 1.8.0 和 1.9.0 两份 Python 发行文件，estimator_checks.check_array_api_input 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-02", "source": "https://pypi.org/project/scikit-learn/1.9.0/#files", "publisher": "scikit-learn · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.8.0 到 1.9.0 的变化

从 1.8.0 升到 1.9.0 时，先看 `sklearn.utils.estimator_checks.check_array_api_input` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `device_name`, `expect_only_array_outputs`
- 旧版单有的形参 · `device`

## 对照发行文件

对照对象是 `scikit_learn-1.8.0-cp313-cp313-win_arm64.whl` 与 `scikit_learn-1.9.0-cp313-cp313-win_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "scikit_learn-1.8.0-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
python inspect_ai_wheel.py "scikit_learn-1.9.0-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
```

[PyPI · 1.8.0 · 2025-12-10](https://pypi.org/project/scikit-learn/1.8.0/#files) · [PyPI · 1.9.0 · 2026-06-02](https://pypi.org/project/scikit-learn/1.9.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `device`，挑一个具体的值，沿着封装层追到 `check_array_api_input`。在 1.8.0 和 1.9.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

升级到 `scikit-learn 1.9.0` 时，我会先在配置字典里找 `device`。`sklearn.utils.estimator_checks.check_array_api_input` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `sklearn.utils.estimator_checks.check_array_api_input` 的参数？从 1.8.0 升到 1.9.0 后，怎样用一次测试查明 `device` 是否仍由这一层决定？
