---
title: "torchcodec 0.10.0 · 安装所需的 Python 版本"
description: "对照 torchcodec 0.9.1 与 0.10.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-01-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-22", "source": "https://pypi.org/project/torchcodec/0.10.0/#files", "publisher": "torchcodec · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.9.1 | `>=3.8` |
| 0.10.0 | `>=3.10` |

## 如何复核

对照对象是 `torchcodec-0.9.1-cp310-cp310-manylinux_2_28_x86_64.whl` 与 `torchcodec-0.10.0-cp310-cp310-manylinux_2_28_x86_64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "torchcodec-0.9.1-cp310-cp310-manylinux_2_28_x86_64.whl"
python inspect_ai_wheel.py "torchcodec-0.10.0-cp310-cp310-manylinux_2_28_x86_64.whl"
```

[PyPI · 0.9.1 · 2025-12-10](https://pypi.org/project/torchcodec/0.9.1/#files) · [PyPI · 0.10.0 · 2026-01-22](https://pypi.org/project/torchcodec/0.10.0/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会把项目锁文件里的 Requires-Python 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

要把 Requires-Python 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
