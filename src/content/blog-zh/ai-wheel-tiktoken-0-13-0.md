---
title: "tiktoken 0.13.0 · regex 的依赖声明有变化"
description: "对照 tiktoken 0.12.0 与 0.13.0 的发行元数据，检查 regex 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-05-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-15", "source": "https://pypi.org/project/tiktoken/0.13.0/#files", "publisher": "tiktoken · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

| 发行版本 | regex 的声明 |
|---|---|
| 0.12.0 | `>=2022.1.18` |
| 0.13.0 | 未限定版本 |

## 如何复核

对照对象是 `tiktoken-0.12.0-cp312-cp312-win_amd64.whl` 与 `tiktoken-0.13.0-cp313-cp313t-win_amd64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "tiktoken-0.12.0-cp312-cp312-win_amd64.whl"
python inspect_ai_wheel.py "tiktoken-0.13.0-cp313-cp313t-win_amd64.whl"
```

[PyPI · 0.12.0 · 2025-10-06](https://pypi.org/project/tiktoken/0.12.0/#files) · [PyPI · 0.13.0 · 2026-05-15](https://pypi.org/project/tiktoken/0.13.0/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会把项目锁文件里的 regex 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

要把 regex 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
