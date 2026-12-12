---
title: "dspy 3.1.3 · gepa 的依赖声明有变化"
description: "对照 dspy 3.1.2 与 3.1.3 的发行元数据，检查 gepa 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-02-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-05", "source": "https://pypi.org/project/dspy/3.1.3/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

| 发行版本 | gepa 的声明 |
|---|---|
| 3.1.2 | `==0.0.24` |
| 3.1.3 | `==0.0.26` |

## 如何复核

对照对象是 `dspy-3.1.2-py3-none-any.whl` 与 `dspy-3.1.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "dspy-3.1.2-py3-none-any.whl"
python inspect_ai_wheel.py "dspy-3.1.3-py3-none-any.whl"
```

[PyPI · 3.1.2 · 2026-01-19](https://pypi.org/project/dspy/3.1.2/#files) · [PyPI · 3.1.3 · 2026-02-05](https://pypi.org/project/dspy/3.1.3/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会把项目锁文件里的 gepa 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

要把 gepa 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
