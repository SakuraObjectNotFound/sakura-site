---
title: "pyannote-audio 4.2.0 · pyannote-metrics 的依赖声明有变化"
description: "对照 pyannote-audio 4.1.1 与 4.2.0 的发行元数据，检查 pyannote-metrics 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/pyannote-audio/4.2.0/#files", "publisher": "pyannote-audio · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.1.1 到 4.2.0 的变化

先在部署用的锁文件里找到 `pyannote-metrics`，记下实际锁定的版本，再对照 4.1.1 和 4.2.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | pyannote-metrics 的声明 |
|---|---|
| 4.1.1 | `>=4.2.0` |
| 4.2.0 | `>=4.3.0` |

## 对照发行文件

对照对象是 `pyannote_audio-4.1.1-py3-none-any.whl` 与 `pyannote_audio-4.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pyannote_audio-4.1.1-py3-none-any.whl"
python inspect_ai_wheel.py "pyannote_audio-4.2.0-py3-none-any.whl"
```

[PyPI · 4.1.1 · 2026-11-19](https://pypi.org/project/pyannote-audio/4.1.1/#files) · [PyPI · 4.2.0 · 2026-12-03](https://pypi.org/project/pyannote-audio/4.2.0/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

取 `pyannote-metrics 4.2.0` 作为边界样本。它符合 `pyannote-audio 4.1.1` 的版本约束，却落在 4.2.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `pyannote-audio 4.2.0` 的环境中，实际锁定的 `pyannote-metrics` 版本同时符合 `>=4.2.0` 和 `>=4.3.0` 吗？如果需要回滚，哪一项会先阻止它？
