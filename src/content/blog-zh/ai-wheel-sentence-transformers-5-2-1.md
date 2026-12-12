---
title: "sentence-transformers 5.2.1 · numpy 的依赖声明有变化"
description: "对照 sentence-transformers 5.2.0 与 5.2.1 的发行元数据，检查 numpy 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-01-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-26", "source": "https://pypi.org/project/sentence-transformers/5.2.1/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

| 发行版本 | numpy 的声明 |
|---|---|
| 5.2.0 | 未列入直接依赖 |
| 5.2.1 | 未限定版本 |

## 如何复核

对照对象是 `sentence_transformers-5.2.0-py3-none-any.whl` 与 `sentence_transformers-5.2.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "sentence_transformers-5.2.0-py3-none-any.whl"
python inspect_ai_wheel.py "sentence_transformers-5.2.1-py3-none-any.whl"
```

[PyPI · 5.2.0 · 2025-12-11](https://pypi.org/project/sentence-transformers/5.2.0/#files) · [PyPI · 5.2.1 · 2026-01-26](https://pypi.org/project/sentence-transformers/5.2.1/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会把项目锁文件里的 numpy 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

要把 numpy 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
