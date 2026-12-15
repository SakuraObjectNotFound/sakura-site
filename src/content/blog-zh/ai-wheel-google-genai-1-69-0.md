---
title: "google-genai 1.69.0 · google-auth 的依赖声明有变化"
description: "google-genai 1.68.0 → 1.69.0，google-auth 的声明从「<3.0.0,>=2.47.0」变为「<3.0.0,>=2.48.1」。直接依赖改了口风，别忘了问问锁文件。"
pubDate: 2026-03-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-28", "source": "https://pypi.org/project/google-genai/1.69.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.68.0 到 1.69.0 的变化

先在部署用的锁文件里找到 `google-auth`，记下实际锁定的版本，再对照 1.68.0 和 1.69.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | google-auth 的声明 |
|---|---|
| 1.68.0 | `<3.0.0,>=2.47.0` |
| 1.69.0 | `<3.0.0,>=2.48.1` |

## 对照发行文件

对照对象是 `google_genai-1.68.0-py3-none-any.whl` 与 `google_genai-1.69.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_genai-1.68.0-py3-none-any.whl"
python inspect_ai_wheel.py "google_genai-1.69.0-py3-none-any.whl"
```

[PyPI · 1.68.0 · 2026-03-18](https://pypi.org/project/google-genai/1.68.0/#files) · [PyPI · 1.69.0 · 2026-03-28](https://pypi.org/project/google-genai/1.69.0/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

取 `google-auth 2.47.0` 作为边界样本。它符合 `google-genai 1.68.0` 的版本约束，却落在 1.69.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `google-genai 1.69.0` 的环境中，实际锁定的 `google-auth` 版本同时符合 `<3.0.0,>=2.47.0` 和 `<3.0.0,>=2.48.1` 吗？如果需要回滚，哪一项会先阻止它？
