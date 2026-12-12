---
title: "timm 1.0.27 · naflexvit.batch_patchify 增加显式参数 channels_last"
description: "对照 timm 的 1.0.26 和 1.0.27 两份 Python 发行文件，naflexvit.batch_patchify 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://pypi.org/project/timm/1.0.27/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `timm.models.naflexvit.batch_patchify` 的定义位置，可以看到这些差异。

- 新增形参 · `channels_last`

## 如何复核

对照对象是 `timm-1.0.26-py3-none-any.whl` 与 `timm-1.0.27-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "timm-1.0.26-py3-none-any.whl" "timm.models.naflexvit.batch_patchify"
python inspect_ai_wheel.py "timm-1.0.27-py3-none-any.whl" "timm.models.naflexvit.batch_patchify"
```

[PyPI · 1.0.26 · 2026-03-23](https://pypi.org/project/timm/1.0.26/#files) · [PyPI · 1.0.27 · 2026-05-08](https://pypi.org/project/timm/1.0.27/#files)

## 留给应用的一项回归练习

保留一个单轮请求和一个带前文的请求；对照输入字段、响应结构和消费端最终读到的值。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `channels_last` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果单轮样例通过，带前文的请求还会经过哪一条不同的数据路径？
