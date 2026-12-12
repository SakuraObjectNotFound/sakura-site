---
title: "deepeval 3.8.3 · context.update_current_trace 增加显式参数 test_case_id"
description: "对照 deepeval 的 3.8.2 和 3.8.3 两份 Python 发行文件，context.update_current_trace 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-31", "source": "https://pypi.org/project/deepeval/3.8.3/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.8.2 到 3.8.3 的变化

从 3.8.2 升到 3.8.3 时，先看 `deepeval.tracing.context.update_current_trace` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `test_case_id`

## 对照发行文件

对照对象是 `deepeval-3.8.2-py3-none-any.whl` 与 `deepeval-3.8.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "deepeval-3.8.2-py3-none-any.whl" "deepeval.tracing.context.update_current_trace"
python inspect_ai_wheel.py "deepeval-3.8.3-py3-none-any.whl" "deepeval.tracing.context.update_current_trace"
```

[PyPI · 3.8.2 · 2026-01-29](https://pypi.org/project/deepeval/3.8.2/#files) · [PyPI · 3.8.3 · 2026-01-31](https://pypi.org/project/deepeval/3.8.3/#files)

## 在项目里做一次回归测试

保留一条在 3.8.2 下通过的 `update_current_trace` 调用，原样放到 3.8.3 里跑一遍。再按新签名给 `test_case_id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`deepeval.tracing.context.update_current_trace` 在 3.8.3 新增了 `test_case_id`，并给它留了默认值。我的第一条测试会沿用 3.8.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.8.3 调用 `update_current_trace` 时，省略 `test_case_id` 会取什么值？你准备拿哪一项结果和 3.8.2 对照？
