---
title: "deepeval 3.8.3 · context.update_current_trace 增加显式参数 test_case_id"
description: "对照 deepeval 的 3.8.2 和 3.8.3 两份 Python 发行文件，context.update_current_trace 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-31", "source": "https://pypi.org/project/deepeval/3.8.3/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.8.2 到 3.8.3 的变化

从 3.8.2 升到 3.8.3 时，先看 `deepeval.tracing.context.update_current_trace` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `test_case_id`

## 对照发行文件

对照对象是 `deepeval-3.8.2-py3-none-any.whl` 与 `deepeval-3.8.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "deepeval-3.8.2-py3-none-any.whl" "deepeval.tracing.context.update_current_trace"
python inspect_ai_wheel.py "deepeval-3.8.3-py3-none-any.whl" "deepeval.tracing.context.update_current_trace"
```

[PyPI · 3.8.2 · 2026-01-29](https://pypi.org/project/deepeval/3.8.2/#files) · [PyPI · 3.8.3 · 2026-01-31](https://pypi.org/project/deepeval/3.8.3/#files)

## 在项目里做一次回归测试

保留一条在 3.8.2 下通过的 `update_current_trace` 调用，原样放到 3.8.3 里跑一遍。再按新签名给 `test_case_id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在记录里单列 `test_case_id` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 3.8.3 调用 `update_current_trace` 时，省略 `test_case_id` 会取什么值？你准备拿哪一项结果和 3.8.2 对照？
