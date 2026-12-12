---
title: "dashscope 1.25.11 · QwenTtsRealtime.update_session 增加显式参数 instructions"
description: "对照 dashscope 的 1.25.10 和 1.25.11 两份 Python 发行文件，QwenTtsRealtime.update_session 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-03", "source": "https://pypi.org/project/dashscope/1.25.11/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
---

## 发行包里改了什么

在 `dashscope.audio.qwen_tts_realtime.qwen_tts_realtime.QwenTtsRealtime.update_session` 的定义位置，可以看到这些差异。

- 新增形参 · `instructions`, `optimize_instructions`

## 如何复核

对照对象是 `dashscope-1.25.10-py3-none-any.whl` 与 `dashscope-1.25.11-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "dashscope-1.25.10-py3-none-any.whl" "dashscope.audio.qwen_tts_realtime.qwen_tts_realtime.QwenTtsRealtime.update_session"
python inspect_ai_wheel.py "dashscope-1.25.11-py3-none-any.whl" "dashscope.audio.qwen_tts_realtime.qwen_tts_realtime.QwenTtsRealtime.update_session"
```

[PyPI · 1.25.10 · 2026-01-29](https://pypi.org/project/dashscope/1.25.10/#files) · [PyPI · 1.25.11 · 2026-02-03](https://pypi.org/project/dashscope/1.25.11/#files)

## 留给应用的一项回归练习

取一段有开头静音的自录短句，保存采样率、静音长度和输出时间标记。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `instructions` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

要分清边界变化和文本变化，需要同时留存哪两份输出？
