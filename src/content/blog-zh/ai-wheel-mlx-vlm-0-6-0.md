---
title: "mlx-vlm 0.6.0 · BatchQuantizedKVCache.make_mask 增加显式参数 N"
description: "对照 mlx-vlm 的 0.5.0 和 0.6.0 两份 Python 发行文件，BatchQuantizedKVCache.make_mask 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-01", "source": "https://pypi.org/project/mlx-vlm/0.6.0/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.5.0 到 0.6.0 的变化

从 0.5.0 升到 0.6.0 时，先看 `mlx_vlm.models.cache.BatchQuantizedKVCache.make_mask` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `N`, `return_array`
- 新增无默认值项 · `N`

## 对照发行文件

对照对象是 `mlx_vlm-0.5.0-py3-none-any.whl` 与 `mlx_vlm-0.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlx_vlm-0.5.0-py3-none-any.whl" "mlx_vlm.models.cache.BatchQuantizedKVCache.make_mask"
python inspect_ai_wheel.py "mlx_vlm-0.6.0-py3-none-any.whl" "mlx_vlm.models.cache.BatchQuantizedKVCache.make_mask"
```

[PyPI · 0.5.0 · 2026-05-06](https://pypi.org/project/mlx-vlm/0.5.0/#files) · [PyPI · 0.6.0 · 2026-06-01](https://pypi.org/project/mlx-vlm/0.6.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.5.0 上跑通过的 `make_mask` 调用。把原参数按 0.6.0 的签名绑定一次，查清 `N` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在 `mlx_vlm.models.cache.BatchQuantizedKVCache.make_mask` 的测试里保留一次省略 `N` 的调用。0.5.0 的签名没有要求提供它，0.6.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

项目中哪一层组装了传给 `mlx_vlm.models.cache.BatchQuantizedKVCache.make_mask` 的参数？从 0.5.0 升到 0.6.0 后，怎样用一次测试查明 `N` 是否仍由这一层决定？
