---
title: "diffusers 0.37.0 · pipeline_loading_utils.load_sub_model 增加显式参数 disable_mmap"
description: "对照 diffusers 的 0.36.0 和 0.37.0 两份 Python 发行文件，pipeline_loading_utils.load_sub_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-05", "source": "https://pypi.org/project/diffusers/0.37.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `diffusers.pipelines.pipeline_loading_utils.load_sub_model` 的定义位置，可以看到这些差异。

- 新增形参 · `disable_mmap`
- 新增无默认值项 · `disable_mmap`

## 如何复核

对照对象是 `diffusers-0.36.0-py3-none-any.whl` 与 `diffusers-0.37.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "diffusers-0.36.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
python inspect_ai_wheel.py "diffusers-0.37.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
```

[PyPI · 0.36.0 · 2025-12-08](https://pypi.org/project/diffusers/0.36.0/#files) · [PyPI · 0.37.0 · 2026-03-05](https://pypi.org/project/diffusers/0.37.0/#files)

## 留给应用的一项回归练习

保留一个单轮请求和一个带前文的请求；对照输入字段、响应结构和消费端最终读到的值。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `disable_mmap` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果单轮样例通过，带前文的请求还会经过哪一条不同的数据路径？
