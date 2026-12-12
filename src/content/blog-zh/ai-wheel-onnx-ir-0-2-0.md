---
title: "onnx-ir 0.2.0 · sympy 的依赖声明有变化"
description: "对照 onnx-ir 0.1.16 与 0.2.0 的发行元数据，检查 sympy 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/onnx-ir/0.2.0/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.16 到 0.2.0 的变化

先在部署用的锁文件里找到 `sympy`，记下实际锁定的版本，再对照 0.1.16 和 0.2.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | sympy 的声明 |
|---|---|
| 0.1.16 | 未列入直接依赖 |
| 0.2.0 | `>=1.13` |

## 对照发行文件

对照对象是 `onnx_ir-0.1.16-py3-none-any.whl` 与 `onnx_ir-0.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "onnx_ir-0.1.16-py3-none-any.whl"
python inspect_ai_wheel.py "onnx_ir-0.2.0-py3-none-any.whl"
```

[PyPI · 0.1.16 · 2026-02-09](https://pypi.org/project/onnx-ir/0.1.16/#files) · [PyPI · 0.2.0 · 2026-02-24](https://pypi.org/project/onnx-ir/0.2.0/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`onnx-ir 0.2.0` 把 `sympy` 列为了直接依赖。先翻一下 0.1.16 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `onnx-ir 0.2.0` 时，哪个包对 `sympy` 的版本限制最严？升级后，解析器会选中哪个版本？
