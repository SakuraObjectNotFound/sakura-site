---
title: "faiss-cpu 1.14.2 · MaskedInvertedLists.prefetch_lists 增加显式参数 nlist_in"
description: "对照 faiss-cpu 的 1.13.2 和 1.14.2 两份 Python 发行文件，MaskedInvertedLists.prefetch_lists 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://pypi.org/project/faiss-cpu/1.14.2/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
---

## 发行包里改了什么

在 `faiss.swigfaiss.MaskedInvertedLists.prefetch_lists` 的定义位置，可以看到这些差异。

- 新增形参 · `nlist_in`
- 旧版单有的形参 · `nlist`
- 新增无默认值项 · `nlist_in`
- 旧版单有的无默认值项 · `nlist`

## 如何复核

对照对象是 `faiss_cpu-1.13.2-cp310-abi3-macosx_14_0_arm64.whl` 与 `faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "faiss_cpu-1.13.2-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.MaskedInvertedLists.prefetch_lists"
python inspect_ai_wheel.py "faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.MaskedInvertedLists.prefetch_lists"
```

[PyPI · 1.13.2 · 2025-12-24](https://pypi.org/project/faiss-cpu/1.13.2/#files) · [PyPI · 1.14.2 · 2026-05-22](https://pypi.org/project/faiss-cpu/1.14.2/#files)

## 留给应用的一项回归练习

用两张尺寸不同、各有一个带颜色标记的图做对照，把尺寸、顺序与返回坐标连在同一条记录里。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `nlist_in` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

若结果的行列顺序发生变化，哪个标记能最快暴露它？
