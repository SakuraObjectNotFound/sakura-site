---
title: "diffusers 0.39.0 · export_utils.encode_video 移除显式参数 video"
description: "对照 diffusers 的 0.38.0 和 0.39.0 两份 Python 发行文件，export_utils.encode_video 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-03", "source": "https://pypi.org/project/diffusers/0.39.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.38.0 到 0.39.0 的变化

从 0.38.0 升到 0.39.0 时，先看 `diffusers.pipelines.ltx2.export_utils.encode_video` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `video`, `fps`, `audio`, `audio_sample_rate`, `output_path`, `video_chunks_number`
- 旧版单有的无默认值项 · `video`, `fps`, `audio`, `audio_sample_rate`, `output_path`

## 对照发行文件

对照对象是 `diffusers-0.38.0-py3-none-any.whl` 与 `diffusers-0.39.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "diffusers-0.38.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
python inspect_ai_wheel.py "diffusers-0.39.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
```

[PyPI · 0.38.0 · 2026-05-01](https://pypi.org/project/diffusers/0.38.0/#files) · [PyPI · 0.39.0 · 2026-07-03](https://pypi.org/project/diffusers/0.39.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `video`，挑一个具体的值，沿着封装层追到 `encode_video`。在 0.38.0 和 0.39.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

升级到 `diffusers 0.39.0` 时，我会先在配置字典里找 `video`。`diffusers.pipelines.ltx2.export_utils.encode_video` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `diffusers.pipelines.ltx2.export_utils.encode_video` 的参数？从 0.38.0 升到 0.39.0 后，怎样用一次测试查明 `video` 是否仍由这一层决定？
