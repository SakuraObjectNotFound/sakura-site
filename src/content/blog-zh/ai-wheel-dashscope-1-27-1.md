---
title: "dashscope 1.27.1 · TranslationRecognizerChat.start 增加显式参数 disfluency_removal_enabled"
description: "从 dashscope 1.27.0 升到 1.27.1，disfluency_removal_enabled 出现在 TranslationRecognizerChat.start 的显式形参里。如果你手写过参数白名单，现在适合翻出来看看。"
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://pypi.org/project/dashscope/1.27.1/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.27.0 到 1.27.1 的变化

从 1.27.0 升到 1.27.1 时，先看 `dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `disfluency_removal_enabled`, `diarization_enabled`, `speaker_count`, `timestamp_alignment_enabled`, `special_word_filter`, `audio_event_detection_enabled`

## 对照发行文件

对照对象是 `dashscope-1.27.0-py3-none-any.whl` 与 `dashscope-1.27.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dashscope-1.27.0-py3-none-any.whl" "dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start"
python inspect_ai_wheel.py "dashscope-1.27.1-py3-none-any.whl" "dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start"
```

[PyPI · 1.27.0 · 2026-08-18](https://pypi.org/project/dashscope/1.27.0/#files) · [PyPI · 1.27.1 · 2026-08-21](https://pypi.org/project/dashscope/1.27.1/#files)

## 在项目里做一次回归测试

保留一条在 1.27.0 下通过的 `start` 调用，原样放到 1.27.1 里跑一遍。再按新签名给 `disfluency_removal_enabled` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start` 在 1.27.1 新增了 `disfluency_removal_enabled`，并给它留了默认值。我的第一条测试会沿用 1.27.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start` 的参数？从 1.27.0 升到 1.27.1 后，怎样用一次测试查明 `disfluency_removal_enabled` 是否仍由这一层决定？
