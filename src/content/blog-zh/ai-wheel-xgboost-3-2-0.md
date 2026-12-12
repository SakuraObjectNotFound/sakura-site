---
title: "xgboost 3.2.0 · Booster.boost 增加显式参数 fobj"
description: "对照 xgboost 的 3.1.3 和 3.2.0 两份 Python 发行文件，Booster.boost 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/xgboost/3.2.0/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.1.3 到 3.2.0 的变化

从 3.1.3 升到 3.2.0 时，先看 `xgboost.core.Booster.boost` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `fobj`
- 旧版单有的无默认值项 · `grad`, `hess`

## 对照发行文件

对照对象是 `xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl` 与 `xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl" "xgboost.core.Booster.boost"
python inspect_ai_wheel.py "xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl" "xgboost.core.Booster.boost"
```

[PyPI · 3.1.3 · 2026-01-10](https://pypi.org/project/xgboost/3.1.3/#files) · [PyPI · 3.2.0 · 2026-02-10](https://pypi.org/project/xgboost/3.2.0/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`xgboost.core.Booster.boost` 在 3.2.0 仍然接收 `grad`，只是允许调用方省略它。先用 3.1.3 的原值重跑，再删掉这一个实参，才能看出默认值有没有改变业务结果。

## 思考

用 3.2.0 调用 `boost` 时，省略 `fobj` 会取什么值？你准备拿哪一项结果和 3.1.3 对照？
