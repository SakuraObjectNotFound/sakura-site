---
title: "faiss-cpu 1.16.0 · Index.train 移除显式参数 n"
description: "对照 faiss-cpu 的 1.15.1 和 1.16.0 两份 Python 发行文件，Index.train 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/faiss-cpu/1.16.0/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.15.1 到 1.16.0 的变化

从 1.15.1 升到 1.16.0 时，先看 `faiss.swigfaiss.Index.train` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `n`, `x`
- 旧版单有的无默认值项 · `n`, `x`

## 对照发行文件

对照对象是 `faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl` 与 `faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.Index.train"
python inspect_ai_wheel.py "faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl" "faiss.swigfaiss.Index.train"
```

[PyPI · 1.15.1 · 2026-09-16](https://pypi.org/project/faiss-cpu/1.15.1/#files) · [PyPI · 1.16.0 · 2026-11-10](https://pypi.org/project/faiss-cpu/1.16.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `n`，挑一个具体的值，沿着封装层追到 `train`。在 1.15.1 和 1.16.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

升级到 `faiss-cpu 1.16.0` 时，我会先在配置字典里找 `n`。`faiss.swigfaiss.Index.train` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `faiss.swigfaiss.Index.train` 的参数？从 1.15.1 升到 1.16.0 后，怎样用一次测试查明 `n` 是否仍由这一层决定？
