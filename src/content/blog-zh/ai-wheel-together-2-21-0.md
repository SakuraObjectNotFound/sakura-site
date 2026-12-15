---
title: "together 2.21.0 · FineTuningResource.create 增加显式参数 early_stopping_enabled"
description: "从 together 2.20.0 升到 2.21.0，early_stopping_enabled 出现在 FineTuningResource.create 的显式形参里。把两版签名叠在一起，这个名字就冒出来了。"
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/together/2.21.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.20.0 到 2.21.0 的变化

从 2.20.0 升到 2.21.0 时，先看 `together.resources.fine_tuning.FineTuningResource.create` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `early_stopping_enabled`, `early_stopping_patience`, `early_stopping_min_delta`, `early_stopping_warmup_evals`

## 对照发行文件

对照对象是 `together-2.20.0-py3-none-any.whl` 与 `together-2.21.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "together-2.20.0-py3-none-any.whl" "together.resources.fine_tuning.FineTuningResource.create"
python inspect_ai_wheel.py "together-2.21.0-py3-none-any.whl" "together.resources.fine_tuning.FineTuningResource.create"
```

[PyPI · 2.20.0 · 2026-06-29](https://pypi.org/project/together/2.20.0/#files) · [PyPI · 2.21.0 · 2026-06-29](https://pypi.org/project/together/2.21.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`together.resources.fine_tuning.FineTuningResource.create` 在 2.21.0 新增了 `early_stopping_enabled`，并给它留了默认值。我的第一条测试会沿用 2.20.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `together.resources.fine_tuning.FineTuningResource.create` 的参数？从 2.20.0 升到 2.21.0 后，怎样用一次测试查明 `early_stopping_enabled` 是否仍由这一层决定？
