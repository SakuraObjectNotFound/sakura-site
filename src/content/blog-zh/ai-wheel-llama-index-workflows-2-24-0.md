---
title: "llama-index-workflows 2.24.0 · SerializedContext.from_dict_auto 增加显式参数 serializer"
description: "对照 llama-index-workflows 的 2.23.3 和 2.24.0 两份 Python 发行文件，SerializedContext.from_dict_auto 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/llama-index-workflows/2.24.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.23.3 到 2.24.0 的变化

从 2.23.3 升到 2.24.0 时，先看 `workflows.context.context_types.SerializedContext.from_dict_auto` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `serializer`

## 对照发行文件

对照对象是 `llama_index_workflows-2.23.3-py3-none-any.whl` 与 `llama_index_workflows-2.24.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.23.3-py3-none-any.whl" "workflows.context.context_types.SerializedContext.from_dict_auto"
python inspect_ai_wheel.py "llama_index_workflows-2.24.0-py3-none-any.whl" "workflows.context.context_types.SerializedContext.from_dict_auto"
```

[PyPI · 2.23.3 · 2026-08-22](https://pypi.org/project/llama-index-workflows/2.23.3/#files) · [PyPI · 2.24.0 · 2026-09-16](https://pypi.org/project/llama-index-workflows/2.24.0/#files)

## 在项目里做一次回归测试

保留一条在 2.23.3 下通过的 `from_dict_auto` 调用，原样放到 2.24.0 里跑一遍。再按新签名给 `serializer` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`workflows.context.context_types.SerializedContext.from_dict_auto` 在 2.24.0 新增了 `serializer`，并给它留了默认值。我的第一条测试会沿用 2.23.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.24.0 调用 `from_dict_auto` 时，省略 `serializer` 会取什么值？你准备拿哪一项结果和 2.23.3 对照？
