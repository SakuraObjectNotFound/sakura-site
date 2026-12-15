---
title: "deepeval 4.0.6 · Synthesizer.generate_goldens_from_contexts 增加显式参数 context_chunk_source_files"
description: "包装函数还背着旧台词吗？Synthesizer.generate_goldens_from_contexts 在 deepeval 4.0.6 明列了 context_chunk_source_files，4.0.5 的签名没列这一项。"
pubDate: 2026-06-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-10", "source": "https://pypi.org/project/deepeval/4.0.6/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.0.5 到 4.0.6 的变化

从 4.0.5 升到 4.0.6 时，先看 `deepeval.synthesizer.synthesizer.Synthesizer.generate_goldens_from_contexts` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `context_chunk_source_files`, `target_files_per_context`

## 对照发行文件

对照对象是 `deepeval-4.0.5-py3-none-any.whl` 与 `deepeval-4.0.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "deepeval-4.0.5-py3-none-any.whl" "deepeval.synthesizer.synthesizer.Synthesizer.generate_goldens_from_contexts"
python inspect_ai_wheel.py "deepeval-4.0.6-py3-none-any.whl" "deepeval.synthesizer.synthesizer.Synthesizer.generate_goldens_from_contexts"
```

[PyPI · 4.0.5 · 2026-05-28](https://pypi.org/project/deepeval/4.0.5/#files) · [PyPI · 4.0.6 · 2026-06-10](https://pypi.org/project/deepeval/4.0.6/#files)

## 在项目里做一次回归测试

保留一条在 4.0.5 下通过的 `generate_goldens_from_contexts` 调用，原样放到 4.0.6 里跑一遍。再按新签名给 `context_chunk_source_files` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`deepeval.synthesizer.synthesizer.Synthesizer.generate_goldens_from_contexts` 在 4.0.6 新增了 `context_chunk_source_files`，并给它留了默认值。我的第一条测试会沿用 4.0.5 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `deepeval.synthesizer.synthesizer.Synthesizer.generate_goldens_from_contexts` 的参数？从 4.0.5 升到 4.0.6 后，怎样用一次测试查明 `context_chunk_source_files` 是否仍由这一层决定？
