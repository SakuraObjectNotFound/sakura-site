---
title: "mlx-vlm 0.3.10 · chat_ui.chat 增加显式参数 top_p"
description: "对照 mlx-vlm 的 0.3.9 和 0.3.10 两份 Python 发行文件，chat_ui.chat 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-28", "source": "https://pypi.org/project/mlx-vlm/0.3.10/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.9 到 0.3.10 的变化

从 0.3.9 升到 0.3.10 时，先看 `mlx_vlm.chat_ui.chat` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `top_p`, `repetition_penalty`, `system_prompt`
- 新增无默认值项 · `top_p`, `repetition_penalty`, `system_prompt`

## 对照发行文件

对照对象是 `mlx_vlm-0.3.9-py3-none-any.whl` 与 `mlx_vlm-0.3.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlx_vlm-0.3.9-py3-none-any.whl" "mlx_vlm.chat_ui.chat"
python inspect_ai_wheel.py "mlx_vlm-0.3.10-py3-none-any.whl" "mlx_vlm.chat_ui.chat"
```

[PyPI · 0.3.9 · 2025-12-03](https://pypi.org/project/mlx-vlm/0.3.9/#files) · [PyPI · 0.3.10 · 2026-01-28](https://pypi.org/project/mlx-vlm/0.3.10/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.3.9 上跑通过的 `chat` 调用。把原参数按 0.3.10 的签名绑定一次，查清 `top_p` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在 `mlx_vlm.chat_ui.chat` 的测试里保留一次省略 `top_p` 的调用。0.3.9 的签名没有要求提供它，0.3.10 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

项目中哪一层组装了传给 `mlx_vlm.chat_ui.chat` 的参数？从 0.3.9 升到 0.3.10 后，怎样用一次测试查明 `top_p` 是否仍由这一层决定？
