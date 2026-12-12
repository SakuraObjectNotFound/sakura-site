---
title: "pyannote-audio 4.0.7 · Pipeline.from_pretrained 增加显式参数 subfolder"
description: "对照 pyannote-audio 的 4.0.5 和 4.0.7 两份 Python 发行文件，Pipeline.from_pretrained 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-30", "source": "https://pypi.org/project/pyannote-audio/4.0.7/#files", "publisher": "pyannote-audio · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.0.5 到 4.0.7 的变化

从 4.0.5 升到 4.0.7 时，先看 `pyannote.audio.core.pipeline.Pipeline.from_pretrained` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `subfolder`

## 对照发行文件

对照对象是 `pyannote_audio-4.0.5-py3-none-any.whl` 与 `pyannote_audio-4.0.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pyannote_audio-4.0.5-py3-none-any.whl" "pyannote.audio.core.pipeline.Pipeline.from_pretrained"
python inspect_ai_wheel.py "pyannote_audio-4.0.7-py3-none-any.whl" "pyannote.audio.core.pipeline.Pipeline.from_pretrained"
```

[PyPI · 4.0.5 · 2026-06-22](https://pypi.org/project/pyannote-audio/4.0.5/#files) · [PyPI · 4.0.7 · 2026-06-30](https://pypi.org/project/pyannote-audio/4.0.7/#files)

## 在项目里做一次回归测试

保留一条在 4.0.5 下通过的 `from_pretrained` 调用，原样放到 4.0.7 里跑一遍。再按新签名给 `subfolder` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`pyannote.audio.core.pipeline.Pipeline.from_pretrained` 在 4.0.7 新增了 `subfolder`，并给它留了默认值。我的第一条测试会沿用 4.0.5 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 4.0.7 调用 `from_pretrained` 时，省略 `subfolder` 会取什么值？你准备拿哪一项结果和 4.0.5 对照？
