---
title: "pyannote-audio 4.0.4 · sample.load_stm 的新定义"
description: "逐项比对 pyannote-audio 4.0.3 与 4.0.4 的 Python 源文件，本次记录定位到 sample.load_stm。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-02-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-07", "source": "https://pypi.org/project/pyannote-audio/4.0.4/#files", "publisher": "pyannote-audio · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`pyannote.audio.sample.load_stm` 的定义出现于 4.0.4，另一份 wheel 中同一路径没有对应定义。

显式形参：`file_stm`

其中没有默认值的形参为 `file_stm`.

## 如何复核

对照对象是 `pyannote_audio-4.0.3-py3-none-any.whl` 与 `pyannote_audio-4.0.4-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "pyannote_audio-4.0.3-py3-none-any.whl" "pyannote.audio.sample.load_stm"
python inspect_ai_wheel.py "pyannote_audio-4.0.4-py3-none-any.whl" "pyannote.audio.sample.load_stm"
```

[PyPI · 4.0.3 · 2025-12-07](https://pypi.org/project/pyannote-audio/4.0.3/#files) · [PyPI · 4.0.4 · 2026-02-07](https://pypi.org/project/pyannote-audio/4.0.4/#files)

## 留给应用的一项回归练习

取一段有开头静音的自录短句，保存采样率、静音长度和输出时间标记。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会先查应用里谁引用了 `load_stm`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

要分清边界变化和文本变化，需要同时留存哪两份输出？
