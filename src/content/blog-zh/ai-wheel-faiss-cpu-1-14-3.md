---
title: "faiss-cpu 1.14.3 · VisitedTable.reserve 增加显式参数 arg2"
description: "对照 faiss-cpu 的 1.14.2 和 1.14.3 两份 Python 发行文件，VisitedTable.reserve 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-13", "source": "https://pypi.org/project/faiss-cpu/1.14.3/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.14.2 到 1.14.3 的变化

从 1.14.2 升到 1.14.3 时，先看 `faiss.swigfaiss.VisitedTable.reserve` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `arg2`
- 旧版单有的形参 · `n`
- 新增无默认值项 · `arg2`
- 旧版单有的无默认值项 · `n`

## 对照发行文件

对照对象是 `faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl` 与 `faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.VisitedTable.reserve"
python inspect_ai_wheel.py "faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.VisitedTable.reserve"
```

[PyPI · 1.14.2 · 2026-05-22](https://pypi.org/project/faiss-cpu/1.14.2/#files) · [PyPI · 1.14.3 · 2026-06-13](https://pypi.org/project/faiss-cpu/1.14.3/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `arg2` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `arg2`？如果拿不到这个值，调用 `reserve` 的流程应该在哪一步停下来？
