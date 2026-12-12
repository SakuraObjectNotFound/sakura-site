---
title: "weave 0.53.6 · SubAgent.record 增加显式参数 input_messages"
description: "对照 weave 的 0.53.4 和 0.53.6 两份 Python 发行文件，SubAgent.record 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/weave/0.53.6/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.53.4 到 0.53.6 的变化

从 0.53.4 升到 0.53.6 时，先看 `weave.conversation.conversation.SubAgent.record` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `input_messages`, `output_messages`, `tool_name`, `tool_call_id`, `tool_call_arguments`, `tool_call_result`

## 对照发行文件

对照对象是 `weave-0.53.4-py3-none-any.whl` 与 `weave-0.53.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "weave-0.53.4-py3-none-any.whl" "weave.conversation.conversation.SubAgent.record"
python inspect_ai_wheel.py "weave-0.53.6-py3-none-any.whl" "weave.conversation.conversation.SubAgent.record"
```

[PyPI · 0.53.4 · 2026-07-30](https://pypi.org/project/weave/0.53.4/#files) · [PyPI · 0.53.6 · 2026-08-13](https://pypi.org/project/weave/0.53.6/#files)

## 在项目里做一次回归测试

保留一条在 0.53.4 下通过的 `record` 调用，原样放到 0.53.6 里跑一遍。再按新签名给 `input_messages` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `input_messages` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.53.6 调用 `record` 时，省略 `input_messages` 会取什么值？你准备拿哪一项结果和 0.53.4 对照？
