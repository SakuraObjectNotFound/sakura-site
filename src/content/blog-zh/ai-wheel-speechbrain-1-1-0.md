---
title: "speechbrain 1.1.0 · Pretrained.from_hparams 移除显式参数 pymodule_file"
description: "对照 speechbrain 的 1.0.3 和 1.1.0 两份 Python 发行文件，Pretrained.from_hparams 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/speechbrain/1.1.0/#files", "publisher": "speechbrain · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
---

## 发行包里改了什么

在 `speechbrain.inference.interfaces.Pretrained.from_hparams` 的定义位置，可以看到这些差异。

- 旧版单有的形参 · `pymodule_file`, `overrides`, `savedir`, `use_auth_token`, `revision`, `download_only`, `huggingface_cache_dir`, `overrides_must_match`, `local_strategy`

## 如何复核

对照对象是 `speechbrain-1.0.3-py3-none-any.whl` 与 `speechbrain-1.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "speechbrain-1.0.3-py3-none-any.whl" "speechbrain.inference.interfaces.Pretrained.from_hparams"
python inspect_ai_wheel.py "speechbrain-1.1.0-py3-none-any.whl" "speechbrain.inference.interfaces.Pretrained.from_hparams"
```

[PyPI · 1.0.3 · 2025-04-07](https://pypi.org/project/speechbrain/1.0.3/#files) · [PyPI · 1.1.0 · 2026-03-31](https://pypi.org/project/speechbrain/1.1.0/#files)

## 留给应用的一项回归练习

取一段有开头静音的自录短句，保存采样率、静音长度和输出时间标记。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `pymodule_file` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

要分清边界变化和文本变化，需要同时留存哪两份输出？
