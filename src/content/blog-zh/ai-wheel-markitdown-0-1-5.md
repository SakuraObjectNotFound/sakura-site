---
title: "markitdown 0.1.5 · onnxruntime 的依赖声明有变化"
description: "对照 markitdown 0.1.4 与 0.1.5 的发行元数据，检查 onnxruntime 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-02-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-20", "source": "https://pypi.org/project/markitdown/0.1.5/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.4 到 0.1.5 的变化

先在部署用的锁文件里找到 `onnxruntime`，记下实际锁定的版本，再对照 0.1.4 和 0.1.5 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | onnxruntime 的声明 |
|---|---|
| 0.1.4 | `<=1.20.1 if sys_platform == "win32"` |
| 0.1.5 | 未列入直接依赖 |

## 对照发行文件

对照对象是 `markitdown-0.1.4-py3-none-any.whl` 与 `markitdown-0.1.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "markitdown-0.1.4-py3-none-any.whl"
python inspect_ai_wheel.py "markitdown-0.1.5-py3-none-any.whl"
```

[PyPI · 0.1.4 · 2025-12-01](https://pypi.org/project/markitdown/0.1.4/#files) · [PyPI · 0.1.5 · 2026-02-20](https://pypi.org/project/markitdown/0.1.5/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会把项目锁文件里的 onnxruntime 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

在你的项目里，哪个包对 `onnxruntime` 的版本限制最严？升级后，解析器会选中哪个版本？
