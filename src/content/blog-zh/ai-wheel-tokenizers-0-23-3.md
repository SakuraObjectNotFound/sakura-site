---
title: "tokenizers 0.23.3 · huggingface-hub 的依赖声明有变化"
description: "对照 tokenizers 0.23.2 与 0.23.3 的发行元数据，检查 huggingface-hub 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-10-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-09", "source": "https://pypi.org/project/tokenizers/0.23.3/#files", "publisher": "tokenizers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.23.2 到 0.23.3 的变化

先在部署用的锁文件里找到 `huggingface-hub`，记下实际锁定的版本，再对照 0.23.2 和 0.23.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | huggingface-hub 的声明 |
|---|---|
| 0.23.2 | `<2.0,>=0.16.4` |
| 0.23.3 | `<3.0,>=0.16.4` |

## 对照发行文件

对照对象是 `tokenizers-0.23.2-cp310-abi3-win32.whl` 与 `tokenizers-0.23.3-cp310-abi3-win32.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "tokenizers-0.23.2-cp310-abi3-win32.whl"
python inspect_ai_wheel.py "tokenizers-0.23.3-cp310-abi3-win32.whl"
```

[PyPI · 0.23.2 · 2026-09-03](https://pypi.org/project/tokenizers/0.23.2/#files) · [PyPI · 0.23.3 · 2026-10-09](https://pypi.org/project/tokenizers/0.23.3/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会把项目锁文件里的 huggingface-hub 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

在你的项目里，哪个包对 `huggingface-hub` 的版本限制最严？升级后，解析器会选中哪个版本？
