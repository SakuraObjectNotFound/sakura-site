---
title: "tantivy 0.27.0 · 安装所需的 Python 版本"
description: "对照 tantivy 0.26.2 与 0.27.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/tantivy/0.27.0/#files", "publisher": "tantivy · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
---

## 发行包里改了什么

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.26.2 | `>=3.10` |
| 0.27.0 | `>=3.11` |

## 如何复核

对照对象是 `tantivy-0.26.2-cp313-cp313-win_amd64.whl` 与 `tantivy-0.27.0-cp311-abi3-win_amd64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "tantivy-0.26.2-cp313-cp313-win_amd64.whl"
python inspect_ai_wheel.py "tantivy-0.27.0-cp311-abi3-win_amd64.whl"
```

[PyPI · 0.26.2 · 2026-09-17](https://pypi.org/project/tantivy/0.26.2/#files) · [PyPI · 0.27.0 · 2026-10-22](https://pypi.org/project/tantivy/0.27.0/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会把项目锁文件里的 Requires-Python 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

要把 Requires-Python 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
