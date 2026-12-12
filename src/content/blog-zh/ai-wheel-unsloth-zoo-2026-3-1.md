---
title: "unsloth-zoo 2026.3.1 · 安装所需的 Python 版本"
description: "对照 unsloth-zoo 2026.2.1 与 2026.3.1 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-03-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-03", "source": "https://pypi.org/project/unsloth-zoo/2026.3.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2026.2.1 到 2026.3.1 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 2026.2.1 | `<3.14,>=3.9` |
| 2026.3.1 | `<3.15,>=3.9` |

## 对照发行文件

对照对象是 `unsloth_zoo-2026.2.1-py3-none-any.whl` 与 `unsloth_zoo-2026.3.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.2.1-py3-none-any.whl"
python inspect_ai_wheel.py "unsloth_zoo-2026.3.1-py3-none-any.whl"
```

[PyPI · 2026.2.1 · 2026-02-10](https://pypi.org/project/unsloth-zoo/2026.2.1/#files) · [PyPI · 2026.3.1 · 2026-03-03](https://pypi.org/project/unsloth-zoo/2026.3.1/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会把项目锁文件里的 Requires-Python 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

你还在维护的环境里，最旧的 Python 是哪个版本？它能安装表中的哪一版？
