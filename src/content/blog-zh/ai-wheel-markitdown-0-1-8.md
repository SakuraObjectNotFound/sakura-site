---
title: "markitdown 0.1.8 · 安装所需的 Python 版本"
description: "对照 markitdown 0.1.7 与 0.1.8 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://pypi.org/project/markitdown/0.1.8/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
---

## 发行包里改了什么

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.1.7 | `>=3.10` |
| 0.1.8 | `<3.15,>=3.10` |

## 如何复核

对照对象是 `markitdown-0.1.7-py3-none-any.whl` 与 `markitdown-0.1.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "markitdown-0.1.7-py3-none-any.whl"
python inspect_ai_wheel.py "markitdown-0.1.8-py3-none-any.whl"
```

[PyPI · 0.1.7 · 2026-07-29](https://pypi.org/project/markitdown/0.1.7/#files) · [PyPI · 0.1.8 · 2026-09-21](https://pypi.org/project/markitdown/0.1.8/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会把项目锁文件里的 Requires-Python 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

要把 Requires-Python 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
