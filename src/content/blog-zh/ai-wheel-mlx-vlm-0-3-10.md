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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "mlx_vlm-0.3.9-py3-none-any.whl" "mlx_vlm.chat_ui.chat"
python inspect_ai_wheel.py "mlx_vlm-0.3.10-py3-none-any.whl" "mlx_vlm.chat_ui.chat"
```

[PyPI · 0.3.9 · 2025-12-03](https://pypi.org/project/mlx-vlm/0.3.9/#files) · [PyPI · 0.3.10 · 2026-01-28](https://pypi.org/project/mlx-vlm/0.3.10/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.3.9 上跑通过的 `chat` 调用。把原参数按 0.3.10 的签名绑定一次，查清 `top_p` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在记录里单列 `top_p` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `top_p`？如果拿不到这个值，调用 `chat` 的流程应该在哪一步停下来？
