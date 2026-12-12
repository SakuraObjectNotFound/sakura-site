---
title: "dashscope 1.25.17 · HttpSpeechSynthesizer.call 的新定义"
description: "逐项比对 dashscope 1.25.16 与 1.25.17 的 Python 源文件，本次记录定位到 HttpSpeechSynthesizer.call。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/dashscope/1.25.17/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call` 的定义出现于 1.25.17，另一份 wheel 中同一路径没有对应定义。

显式形参：`model`, `text`, `voice`, `audio_format`, `sample_rate`, `stream`, `workspace`, `api_key`, `url`

其中没有默认值的形参为 `model`, `text`, `voice`.

## 如何复核

对照对象是 `dashscope-1.25.16-py3-none-any.whl` 与 `dashscope-1.25.17-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "dashscope-1.25.16-py3-none-any.whl" "dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call"
python inspect_ai_wheel.py "dashscope-1.25.17-py3-none-any.whl" "dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call"
```

[PyPI · 1.25.16 · 2026-04-07](https://pypi.org/project/dashscope/1.25.16/#files) · [PyPI · 1.25.17 · 2026-04-16](https://pypi.org/project/dashscope/1.25.17/#files)

## 留给应用的一项回归练习

取一段有开头静音的自录短句，保存采样率、静音长度和输出时间标记。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会先查应用里谁引用了 `call`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

要分清边界变化和文本变化，需要同时留存哪两份输出？
