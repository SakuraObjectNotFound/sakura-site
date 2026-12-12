---
title: "faiss-cpu 1.15.1 · RaBitQDistanceComputer.symmetric_dis 增加显式参数 i"
description: "对照 faiss-cpu 的 1.15.0 和 1.15.1 两份 Python 发行文件，RaBitQDistanceComputer.symmetric_dis 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/faiss-cpu/1.15.1/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.15.0 到 1.15.1 的变化

从 1.15.0 升到 1.15.1 时，先看 `faiss.swigfaiss.RaBitQDistanceComputer.symmetric_dis` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `i`, `j`
- 旧版单有的形参 · `arg2`, `arg3`
- 新增无默认值项 · `i`, `j`
- 旧版单有的无默认值项 · `arg2`, `arg3`

## 对照发行文件

对照对象是 `faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl` 与 `faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.RaBitQDistanceComputer.symmetric_dis"
python inspect_ai_wheel.py "faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.RaBitQDistanceComputer.symmetric_dis"
```

[PyPI · 1.15.0 · 2026-08-03](https://pypi.org/project/faiss-cpu/1.15.0/#files) · [PyPI · 1.15.1 · 2026-09-16](https://pypi.org/project/faiss-cpu/1.15.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.15.0 上跑通过的 `symmetric_dis` 调用。把原参数按 1.15.1 的签名绑定一次，查清 `i` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `i` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `i`？如果拿不到这个值，调用 `symmetric_dis` 的流程应该在哪一步停下来？
