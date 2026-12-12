---
title: "openinference-instrumentation 0.1.84 · config.get_current_trace_config 的新定义"
description: "逐项比对 openinference-instrumentation 0.1.83 与 0.1.84 的 Python 源文件，本次记录定位到 config.get_current_trace_config。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/openinference-instrumentation/0.1.84/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`openinference.instrumentation.config.get_current_trace_config` 的定义出现于 0.1.84，另一份 wheel 中同一路径没有对应定义。

显式形参：`default`

其中没有默认值的形参为 `default`.

## 如何复核

对照对象是 `openinference_instrumentation-0.1.83-py3-none-any.whl` 与 `openinference_instrumentation-0.1.84-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.83-py3-none-any.whl" "openinference.instrumentation.config.get_current_trace_config"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.84-py3-none-any.whl" "openinference.instrumentation.config.get_current_trace_config"
```

[PyPI · 0.1.83 · 2026-11-21](https://pypi.org/project/openinference-instrumentation/0.1.83/#files) · [PyPI · 0.1.84 · 2026-12-03](https://pypi.org/project/openinference-instrumentation/0.1.84/#files)

## 留给应用的一项回归练习

固定一个正常结果和一个已知偏差，逐项记下记录编号、分数及分母，避免只对比汇总值。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会先查应用里谁引用了 `get_current_trace_config`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

若总分相同，两条记录的评分是否可能已经互换？
