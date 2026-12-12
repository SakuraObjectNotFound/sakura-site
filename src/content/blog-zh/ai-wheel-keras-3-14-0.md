---
title: "keras 3.14.0 · rnn.lstm 增加显式参数 inputs"
description: "对照 keras 的 3.12.1 和 3.14.0 两份 Python 发行文件，rnn.lstm 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-03", "source": "https://pypi.org/project/keras/3.14.0/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.12.1 到 3.14.0 的变化

从 3.12.1 升到 3.14.0 时，先看 `keras.src.backend.jax.rnn.lstm` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `inputs`, `initial_state_h`, `initial_state_c`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`, `return_sequences`, `go_backwards`, `unroll`
- 新增无默认值项 · `inputs`, `initial_state_h`, `initial_state_c`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`

## 对照发行文件

对照对象是 `keras-3.12.1-py3-none-any.whl` 与 `keras-3.14.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "keras-3.12.1-py3-none-any.whl" "keras.src.backend.jax.rnn.lstm"
python inspect_ai_wheel.py "keras-3.14.0-py3-none-any.whl" "keras.src.backend.jax.rnn.lstm"
```

[PyPI · 3.12.1 · 2026-01-30](https://pypi.org/project/keras/3.12.1/#files) · [PyPI · 3.14.0 · 2026-04-03](https://pypi.org/project/keras/3.14.0/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在 `keras.src.backend.jax.rnn.lstm` 的测试里保留一次省略 `inputs` 的调用。3.12.1 的签名没有要求提供它，3.14.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

项目中哪一层组装了传给 `keras.src.backend.jax.rnn.lstm` 的参数？从 3.12.1 升到 3.14.0 后，怎样用一次测试查明 `inputs` 是否仍由这一层决定？
