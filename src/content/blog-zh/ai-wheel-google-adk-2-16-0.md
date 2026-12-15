---
title: "google-adk 2.16.0 · google-genai 的依赖声明有变化"
description: "名字眼熟也得看小字，版本条件就藏在后面。google-adk 2.15.1 → 2.16.0，google-genai 的声明从「<3,>=2.34」变为「<4,>=2.34」。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/google-adk/2.16.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.15.1 到 2.16.0 的变化

先在部署用的锁文件里找到 `google-genai`，记下实际锁定的版本，再对照 2.15.1 和 2.16.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | google-genai 的声明 |
|---|---|
| 2.15.1 | `<3,>=2.34` |
| 2.16.0 | `<4,>=2.34` |

## 对照发行文件

对照对象是 `google_adk-2.15.1-py3-none-any.whl` 与 `google_adk-2.16.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_adk-2.15.1-py3-none-any.whl"
python inspect_ai_wheel.py "google_adk-2.16.0-py3-none-any.whl"
```

[PyPI · 2.15.1 · 2026-11-25](https://pypi.org/project/google-adk/2.15.1/#files) · [PyPI · 2.16.0 · 2026-12-03](https://pypi.org/project/google-adk/2.16.0/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

取 `google-genai 3` 作为边界样本。它符合 `google-adk 2.16.0` 的版本约束，却落在 2.15.1 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `google-adk 2.16.0` 的环境中，实际锁定的 `google-genai` 版本同时符合 `<3,>=2.34` 和 `<4,>=2.34` 吗？如果需要回滚，哪一项会先阻止它？
