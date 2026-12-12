---
title: "faiss-cpu 1.16.1 · Index.train 增加显式参数 n"
description: "对照 faiss-cpu 的 1.16.0 和 1.16.1 两份 Python 发行文件，Index.train 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/faiss-cpu/1.16.1/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.16.0 到 1.16.1 的变化

从 1.16.0 升到 1.16.1 时，先看 `faiss.swigfaiss.Index.train` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `n`, `x`
- 新增无默认值项 · `n`, `x`

## 对照发行文件

对照对象是 `faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl` 与 `faiss_cpu-1.16.1-cp310-abi3-macosx_15_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl" "faiss.swigfaiss.Index.train"
python inspect_ai_wheel.py "faiss_cpu-1.16.1-cp310-abi3-macosx_15_0_arm64.whl" "faiss.swigfaiss.Index.train"
```

[PyPI · 1.16.0 · 2026-11-10](https://pypi.org/project/faiss-cpu/1.16.0/#files) · [PyPI · 1.16.1 · 2026-12-04](https://pypi.org/project/faiss-cpu/1.16.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.16.0 上跑通过的 `train` 调用。把原参数按 1.16.1 的签名绑定一次，查清 `n` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会在 `faiss.swigfaiss.Index.train` 的测试里保留一次省略 `n` 的调用。1.16.0 的签名没有要求提供它，1.16.1 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

项目中哪一层组装了传给 `faiss.swigfaiss.Index.train` 的参数？从 1.16.0 升到 1.16.1 后，怎样用一次测试查明 `n` 是否仍由这一层决定？
