---
title: "pyannote-audio 4.0.7 · Pipeline.from_pretrained 增加显式参数 subfolder"
description: "对照 pyannote-audio 的 4.0.5 和 4.0.7 两份 Python 发行文件，Pipeline.from_pretrained 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-30", "source": "https://pypi.org/project/pyannote-audio/4.0.7/#files", "publisher": "pyannote-audio · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
---

## 发行包里改了什么

在 `pyannote.audio.core.pipeline.Pipeline.from_pretrained` 的定义位置，可以看到这些差异。

- 新增形参 · `subfolder`

## 如何复核

对照对象是 `pyannote_audio-4.0.5-py3-none-any.whl` 与 `pyannote_audio-4.0.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "pyannote_audio-4.0.5-py3-none-any.whl" "pyannote.audio.core.pipeline.Pipeline.from_pretrained"
python inspect_ai_wheel.py "pyannote_audio-4.0.7-py3-none-any.whl" "pyannote.audio.core.pipeline.Pipeline.from_pretrained"
```

[PyPI · 4.0.5 · 2026-06-22](https://pypi.org/project/pyannote-audio/4.0.5/#files) · [PyPI · 4.0.7 · 2026-06-30](https://pypi.org/project/pyannote-audio/4.0.7/#files)

## 留给应用的一项回归练习

取一段有开头静音的自录短句，保存采样率、静音长度和输出时间标记。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `subfolder` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

要分清边界变化和文本变化，需要同时留存哪两份输出？
