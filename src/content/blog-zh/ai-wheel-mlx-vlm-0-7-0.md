---
title: "mlx-vlm 0.7.0 · utils.load_video 增加显式参数 sampling"
description: "对照 mlx-vlm 的 0.6.17 和 0.7.0 两份 Python 发行文件，utils.load_video 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-07", "source": "https://pypi.org/project/mlx-vlm/0.7.0/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.6.17 到 0.7.0 的变化

从 0.6.17 升到 0.7.0 时，先看 `mlx_vlm.utils.load_video` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `sampling`
- 旧版单有的形参 · `fps`, `nframes`, `min_frames`, `max_frames`, `frame_factor`

## 对照发行文件

对照对象是 `mlx_vlm-0.6.17-py3-none-any.whl` 与 `mlx_vlm-0.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.17-py3-none-any.whl" "mlx_vlm.utils.load_video"
python inspect_ai_wheel.py "mlx_vlm-0.7.0-py3-none-any.whl" "mlx_vlm.utils.load_video"
```

[PyPI · 0.6.17 · 2026-08-26](https://pypi.org/project/mlx-vlm/0.6.17/#files) · [PyPI · 0.7.0 · 2026-09-07](https://pypi.org/project/mlx-vlm/0.7.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `fps`，挑一个具体的值，沿着封装层追到 `load_video`。在 0.6.17 和 0.7.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

升级到 `mlx-vlm 0.7.0` 时，我会先在配置字典里找 `fps`。`mlx_vlm.utils.load_video` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `mlx_vlm.utils.load_video` 的参数？从 0.6.17 升到 0.7.0 后，怎样用一次测试查明 `fps` 是否仍由这一层决定？
