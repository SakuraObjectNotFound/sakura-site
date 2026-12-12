---
title: "dashscope 1.26.5 · OmniRealtimeConversation.update_session 增加显式参数 input_audio_config"
description: "对照 dashscope 的 1.26.4 和 1.26.5 两份 Python 发行文件，OmniRealtimeConversation.update_session 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/dashscope/1.26.5/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.26.4 到 1.26.5 的变化

从 1.26.4 升到 1.26.5 时，先看 `dashscope.audio.qwen_omni.omni_realtime.OmniRealtimeConversation.update_session` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `input_audio_config`, `output_audio_config`

## 对照发行文件

对照对象是 `dashscope-1.26.4-py3-none-any.whl` 与 `dashscope-1.26.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dashscope-1.26.4-py3-none-any.whl" "dashscope.audio.qwen_omni.omni_realtime.OmniRealtimeConversation.update_session"
python inspect_ai_wheel.py "dashscope-1.26.5-py3-none-any.whl" "dashscope.audio.qwen_omni.omni_realtime.OmniRealtimeConversation.update_session"
```

[PyPI · 1.26.4 · 2026-07-17](https://pypi.org/project/dashscope/1.26.4/#files) · [PyPI · 1.26.5 · 2026-07-31](https://pypi.org/project/dashscope/1.26.5/#files)

## 在项目里做一次回归测试

保留一条在 1.26.4 下通过的 `update_session` 调用，原样放到 1.26.5 里跑一遍。再按新签名给 `input_audio_config` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`dashscope.audio.qwen_omni.omni_realtime.OmniRealtimeConversation.update_session` 在 1.26.5 新增了 `input_audio_config`，并给它留了默认值。我的第一条测试会沿用 1.26.4 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `dashscope.audio.qwen_omni.omni_realtime.OmniRealtimeConversation.update_session` 的参数？从 1.26.4 升到 1.26.5 后，怎样用一次测试查明 `input_audio_config` 是否仍由这一层决定？
