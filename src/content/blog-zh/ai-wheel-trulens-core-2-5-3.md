---
title: "trulens-core 2.5.3 · trace_compression.compress_trace_for_feedback 增加显式参数 preserve_plan"
description: "对照 trulens-core 的 2.5.2 和 2.5.3 两份 Python 发行文件，trace_compression.compress_trace_for_feedback 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-15", "source": "https://pypi.org/project/trulens-core/2.5.3/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.5.2 到 2.5.3 的变化

从 2.5.2 升到 2.5.3 时，先看 `trulens.core.utils.trace_compression.compress_trace_for_feedback` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `preserve_plan`, `target_token_limit`

## 对照发行文件

对照对象是 `trulens_core-2.5.2-py3-none-any.whl` 与 `trulens_core-2.5.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trulens_core-2.5.2-py3-none-any.whl" "trulens.core.utils.trace_compression.compress_trace_for_feedback"
python inspect_ai_wheel.py "trulens_core-2.5.3-py3-none-any.whl" "trulens.core.utils.trace_compression.compress_trace_for_feedback"
```

[PyPI · 2.5.2 · 2025-12-11](https://pypi.org/project/trulens-core/2.5.2/#files) · [PyPI · 2.5.3 · 2026-01-15](https://pypi.org/project/trulens-core/2.5.3/#files)

## 在项目里做一次回归测试

保留一条在 2.5.2 下通过的 `compress_trace_for_feedback` 调用，原样放到 2.5.3 里跑一遍。再按新签名给 `preserve_plan` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`trulens.core.utils.trace_compression.compress_trace_for_feedback` 在 2.5.3 新增了 `preserve_plan`，并给它留了默认值。我的第一条测试会沿用 2.5.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `trulens.core.utils.trace_compression.compress_trace_for_feedback` 的参数？从 2.5.2 升到 2.5.3 后，怎样用一次测试查明 `preserve_plan` 是否仍由这一层决定？
