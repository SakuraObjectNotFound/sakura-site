---
title: "faiss-cpu 1.15.0 · swigfaiss.get_extra_distance_computer 移除显式参数 nb"
description: "对照 faiss-cpu 的 1.14.3 和 1.15.0 两份 Python 发行文件，swigfaiss.get_extra_distance_computer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-03", "source": "https://pypi.org/project/faiss-cpu/1.15.0/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.14.3 到 1.15.0 的变化

从 1.14.3 升到 1.15.0 时，先看 `faiss.swigfaiss.get_extra_distance_computer` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `nb`
- 旧版单有的无默认值项 · `nb`

## 对照发行文件

对照对象是 `faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl` 与 `faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.get_extra_distance_computer"
python inspect_ai_wheel.py "faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.get_extra_distance_computer"
```

[PyPI · 1.14.3 · 2026-06-13](https://pypi.org/project/faiss-cpu/1.14.3/#files) · [PyPI · 1.15.0 · 2026-08-03](https://pypi.org/project/faiss-cpu/1.15.0/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `nb` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 1.15.0 里重放一次 `get_extra_distance_computer` 调用，参数 `nb` 最终去了哪里？把外层封装也一起查一遍。
