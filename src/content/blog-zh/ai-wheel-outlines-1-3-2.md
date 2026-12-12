---
title: "outlines 1.3.2 · backends.get_json_schema_logits_processor 增加显式参数 whitespace_pattern"
description: "对照 outlines 的 1.3.1 和 1.3.2 两份 Python 发行文件，backends.get_json_schema_logits_processor 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/outlines/1.3.2/#files", "publisher": "outlines · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.3.1 到 1.3.2 的变化

从 1.3.1 升到 1.3.2 时，先看 `outlines.backends.get_json_schema_logits_processor` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `whitespace_pattern`

## 对照发行文件

对照对象是 `outlines-1.3.1-py3-none-any.whl` 与 `outlines-1.3.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "outlines-1.3.1-py3-none-any.whl" "outlines.backends.get_json_schema_logits_processor"
python inspect_ai_wheel.py "outlines-1.3.2-py3-none-any.whl" "outlines.backends.get_json_schema_logits_processor"
```

[PyPI · 1.3.1 · 2026-06-30](https://pypi.org/project/outlines/1.3.1/#files) · [PyPI · 1.3.2 · 2026-07-20](https://pypi.org/project/outlines/1.3.2/#files)

## 在项目里做一次回归测试

保留一条在 1.3.1 下通过的 `get_json_schema_logits_processor` 调用，原样放到 1.3.2 里跑一遍。再按新签名给 `whitespace_pattern` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `whitespace_pattern` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.3.2 调用 `get_json_schema_logits_processor` 时，省略 `whitespace_pattern` 会取什么值？你准备拿哪一项结果和 1.3.1 对照？
