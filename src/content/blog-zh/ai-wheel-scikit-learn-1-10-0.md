---
title: "scikit-learn 1.10.0 · estimator_checks.check_array_api_input 增加显式参数 X_ns_and_device"
description: "两份 wheel 摊在桌上，多出来的座位留给了谁？从 scikit-learn 1.9.1 升到 1.10.0，X_ns_and_device 出现在 estimator_checks.check_array_api_input 的显式形参里。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/scikit-learn/1.10.0/#files", "publisher": "scikit-learn · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.9.1 到 1.10.0 的变化

从 1.9.1 升到 1.10.0 时，先看 `sklearn.utils.estimator_checks.check_array_api_input` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `X_ns_and_device`, `other_ns_and_device`, `check_name`
- 旧版单有的形参 · `array_namespace`, `device_name`
- 新增无默认值项 · `X_ns_and_device`
- 旧版单有的无默认值项 · `array_namespace`

## 对照发行文件

对照对象是 `scikit_learn-1.9.1-cp313-cp313-win_arm64.whl` 与 `scikit_learn-1.10.0-cp313-cp313-win_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "scikit_learn-1.9.1-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
python inspect_ai_wheel.py "scikit_learn-1.10.0-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
```

[PyPI · 1.9.1 · 2026-09-10](https://pypi.org/project/scikit-learn/1.9.1/#files) · [PyPI · 1.10.0 · 2026-12-09](https://pypi.org/project/scikit-learn/1.10.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.9.1 上跑通过的 `check_array_api_input` 调用。把原参数按 1.10.0 的签名绑定一次，查清 `X_ns_and_device` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`sklearn.utils.estimator_checks.check_array_api_input` 在 1.10.0 要求提供 `X_ns_and_device`，而 1.9.1 里的 `array_namespace` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `sklearn.utils.estimator_checks.check_array_api_input` 的参数？从 1.9.1 升到 1.10.0 后，怎样用一次测试查明 `X_ns_and_device` 是否仍由这一层决定？
