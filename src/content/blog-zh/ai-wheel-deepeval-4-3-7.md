---
title: "deepeval 4.3.7 · analysis.frame_samples 的新定义"
description: "逐项比对 deepeval 4.3.6 与 4.3.7 的 Python 源文件，本次记录定位到 analysis.frame_samples。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://pypi.org/project/deepeval/4.3.7/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`deepeval.metrics.voice.utils.analysis.frame_samples` 的定义出现于 4.3.7，另一份 wheel 中同一路径没有对应定义。

显式形参：`samples`, `sample_rate`, `frame_ms`

其中没有默认值的形参为 `samples`, `sample_rate`.

## 如何复核

对照对象是 `deepeval-4.3.6-py3-none-any.whl` 与 `deepeval-4.3.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "deepeval-4.3.6-py3-none-any.whl" "deepeval.metrics.voice.utils.analysis.frame_samples"
python inspect_ai_wheel.py "deepeval-4.3.7-py3-none-any.whl" "deepeval.metrics.voice.utils.analysis.frame_samples"
```

[PyPI · 4.3.6 · 2026-11-25](https://pypi.org/project/deepeval/4.3.6/#files) · [PyPI · 4.3.7 · 2026-12-01](https://pypi.org/project/deepeval/4.3.7/#files)

## 留给应用的一项回归练习

取一段有开头静音的自录短句，保存采样率、静音长度和输出时间标记。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会先查应用里谁引用了 `frame_samples`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

要分清边界变化和文本变化，需要同时留存哪两份输出？
