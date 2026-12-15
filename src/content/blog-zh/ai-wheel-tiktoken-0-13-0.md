---
title: "tiktoken 0.13.0 · regex 的依赖声明有变化"
description: "谁把它带进环境的？先翻发行包的直接依赖。tiktoken 0.12.0 → 0.13.0，regex 的声明从「>=2022.1.18」变为「未限定版本」。"
pubDate: 2026-05-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-15", "source": "https://pypi.org/project/tiktoken/0.13.0/#files", "publisher": "tiktoken · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.12.0 到 0.13.0 的变化

先在部署用的锁文件里找到 `regex`，记下实际锁定的版本，再对照 0.12.0 和 0.13.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | regex 的声明 |
|---|---|
| 0.12.0 | `>=2022.1.18` |
| 0.13.0 | 未限定版本 |

## 对照发行文件

对照对象是 `tiktoken-0.12.0-cp312-cp312-win_amd64.whl` 与 `tiktoken-0.13.0-cp313-cp313t-win_amd64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "tiktoken-0.12.0-cp312-cp312-win_amd64.whl"
python inspect_ai_wheel.py "tiktoken-0.13.0-cp313-cp313t-win_amd64.whl"
```

[PyPI · 0.12.0 · 2025-10-06](https://pypi.org/project/tiktoken/0.12.0/#files) · [PyPI · 0.13.0 · 2026-05-15](https://pypi.org/project/tiktoken/0.13.0/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

旧版 tiktoken 为 regex 设了下限 >=2022.1.18。在 0.13.0 中，regex 仍然列在直接依赖里，只是这一行没有再写版本限制。锁文件中原有的版本仍可能由别的包决定。

## 思考

升级到 `tiktoken 0.13.0` 时，哪个包对 `regex` 的版本限制最严？升级后，解析器会选中哪个版本？
