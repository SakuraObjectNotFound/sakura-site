---
title: "pymupdf4llm 2.0 · psutil 的依赖声明有变化"
description: "对照 pymupdf4llm 1.28.2 与 2.0 的发行元数据，检查 psutil 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-10-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-19", "source": "https://pypi.org/project/pymupdf4llm/2.0/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
---

## 发行包里改了什么

| 发行版本 | psutil 的声明 |
|---|---|
| 1.28.2 | 未限定版本 |
| 2.0 | 未列入直接依赖 |

## 如何复核

对照对象是 `pymupdf4llm-1.28.2-py3-none-any.whl` 与 `pymupdf4llm-2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "pymupdf4llm-1.28.2-py3-none-any.whl"
python inspect_ai_wheel.py "pymupdf4llm-2.0-py3-none-any.whl"
```

[PyPI · 1.28.2 · 2026-08-06](https://pypi.org/project/pymupdf4llm/1.28.2/#files) · [PyPI · 2.0 · 2026-10-19](https://pypi.org/project/pymupdf4llm/2.0/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会把项目锁文件里的 psutil 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

要把 psutil 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
