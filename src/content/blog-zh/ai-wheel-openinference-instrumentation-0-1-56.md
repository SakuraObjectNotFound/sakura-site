---
title: "openinference-instrumentation 0.1.56 · TraceConfig.mask 增加显式参数 externalize"
description: "对照 openinference-instrumentation 的 0.1.55 和 0.1.56 两份 Python 发行文件，TraceConfig.mask 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/openinference-instrumentation/0.1.56/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `openinference.instrumentation.config.TraceConfig.mask` 的定义位置，可以看到这些差异。

- 新增形参 · `externalize`

## 如何复核

对照对象是 `openinference_instrumentation-0.1.55-py3-none-any.whl` 与 `openinference_instrumentation-0.1.56-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.55-py3-none-any.whl" "openinference.instrumentation.config.TraceConfig.mask"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.56-py3-none-any.whl" "openinference.instrumentation.config.TraceConfig.mask"
```

[PyPI · 0.1.55 · 2026-07-30](https://pypi.org/project/openinference-instrumentation/0.1.55/#files) · [PyPI · 0.1.56 · 2026-07-31](https://pypi.org/project/openinference-instrumentation/0.1.56/#files)

## 留给应用的一项回归练习

用两张尺寸不同、各有一个带颜色标记的图做对照，把尺寸、顺序与返回坐标连在同一条记录里。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `externalize` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

若结果的行列顺序发生变化，哪个标记能最快暴露它？
