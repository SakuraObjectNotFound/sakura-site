---
title: "dashscope 1.27.6 · messages.tool_result_for_history 增加显式参数 note"
description: "对照 dashscope 的 1.27.5 和 1.27.6 两份 Python 发行文件，messages.tool_result_for_history 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-17", "source": "https://pypi.org/project/dashscope/1.27.6/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.27.5 到 1.27.6 的变化

从 1.27.5 升到 1.27.6 时，先看 `dashscope.acli.utils.messages.tool_result_for_history` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `note`

## 对照发行文件

对照对象是 `dashscope-1.27.5-py3-none-any.whl` 与 `dashscope-1.27.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "dashscope-1.27.5-py3-none-any.whl" "dashscope.acli.utils.messages.tool_result_for_history"
python inspect_ai_wheel.py "dashscope-1.27.6-py3-none-any.whl" "dashscope.acli.utils.messages.tool_result_for_history"
```

[PyPI · 1.27.5 · 2026-09-11](https://pypi.org/project/dashscope/1.27.5/#files) · [PyPI · 1.27.6 · 2026-09-17](https://pypi.org/project/dashscope/1.27.6/#files)

## 在项目里做一次回归测试

保留一条在 1.27.5 下通过的 `tool_result_for_history` 调用，原样放到 1.27.6 里跑一遍。再按新签名给 `note` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `note` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.27.6 调用 `tool_result_for_history` 时，省略 `note` 会取什么值？你准备拿哪一项结果和 1.27.5 对照？
