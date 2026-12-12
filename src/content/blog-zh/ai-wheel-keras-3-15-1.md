---
title: "keras 3.15.1 · rnn.gru 增加显式参数 inputs"
description: "对照 keras 的 3.12.3 和 3.15.1 两份 Python 发行文件，rnn.gru 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/keras/3.15.1/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.12.3 到 3.15.1 的变化

从 3.12.3 升到 3.15.1 时，先看 `keras.src.backend.torch.rnn.gru` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `inputs`, `initial_state`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`, `return_sequences`, `go_backwards`, `unroll`, `reset_after`
- 新增无默认值项 · `inputs`, `initial_state`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`

## 对照发行文件

对照对象是 `keras-3.12.3-py3-none-any.whl` 与 `keras-3.15.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "keras-3.12.3-py3-none-any.whl" "keras.src.backend.torch.rnn.gru"
python inspect_ai_wheel.py "keras-3.15.1-py3-none-any.whl" "keras.src.backend.torch.rnn.gru"
```

[PyPI · 3.12.3 · 2026-06-26](https://pypi.org/project/keras/3.12.3/#files) · [PyPI · 3.15.1 · 2026-07-29](https://pypi.org/project/keras/3.15.1/#files)

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `inputs` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `inputs`？如果拿不到这个值，调用 `gru` 的流程应该在哪一步停下来？
