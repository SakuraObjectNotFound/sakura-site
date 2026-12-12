---
title: "librosa 1.0.1 · effects.pitch_shift 增加显式参数 n_fft"
description: "对照 librosa 的 1.0.0 和 1.0.1 两份 Python 发行文件，effects.pitch_shift 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-12", "source": "https://pypi.org/project/librosa/1.0.1/#files", "publisher": "librosa · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
---

## 发行包里改了什么

在 `librosa.effects.pitch_shift` 的定义位置，可以看到这些差异。

- 新增形参 · `n_fft`, `hop_length`, `win_length`, `window`, `center`, `pad_mode`

## 如何复核

对照对象是 `librosa-1.0.0-py3-none-any.whl` 与 `librosa-1.0.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "librosa-1.0.0-py3-none-any.whl" "librosa.effects.pitch_shift"
python inspect_ai_wheel.py "librosa-1.0.1-py3-none-any.whl" "librosa.effects.pitch_shift"
```

[PyPI · 1.0.0 · 2026-08-11](https://pypi.org/project/librosa/1.0.0/#files) · [PyPI · 1.0.1 · 2026-11-12](https://pypi.org/project/librosa/1.0.1/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `n_fft` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

要把 effects.pitch_shift 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
