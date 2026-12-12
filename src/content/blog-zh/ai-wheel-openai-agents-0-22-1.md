---
title: "openai-agents 0.22.1 · pty_output.collect_pty_output 增加显式参数 poll_output"
description: "对照 openai-agents 的 0.22.0 和 0.22.1 两份 Python 发行文件，pty_output.collect_pty_output 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-08", "source": "https://pypi.org/project/openai-agents/0.22.1/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.22.0 到 0.22.1 的变化

从 0.22.0 升到 0.22.1 时，先看 `agents.sandbox.session.pty_output.collect_pty_output` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `poll_output`, `settle_output`, `wait_for_output`

## 对照发行文件

对照对象是 `openai_agents-0.22.0-py3-none-any.whl` 与 `openai_agents-0.22.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openai_agents-0.22.0-py3-none-any.whl" "agents.sandbox.session.pty_output.collect_pty_output"
python inspect_ai_wheel.py "openai_agents-0.22.1-py3-none-any.whl" "agents.sandbox.session.pty_output.collect_pty_output"
```

[PyPI · 0.22.0 · 2026-08-19](https://pypi.org/project/openai-agents/0.22.0/#files) · [PyPI · 0.22.1 · 2026-09-08](https://pypi.org/project/openai-agents/0.22.1/#files)

## 在项目里做一次回归测试

保留一条在 0.22.0 下通过的 `collect_pty_output` 调用，原样放到 0.22.1 里跑一遍。再按新签名给 `poll_output` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `poll_output` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.22.1 调用 `collect_pty_output` 时，省略 `poll_output` 会取什么值？你准备拿哪一项结果和 0.22.0 对照？
