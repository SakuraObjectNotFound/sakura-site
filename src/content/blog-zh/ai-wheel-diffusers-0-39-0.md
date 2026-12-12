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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "diffusers-0.38.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
python inspect_ai_wheel.py "diffusers-0.39.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
```

[PyPI · 0.38.0 · 2026-05-01](https://pypi.org/project/diffusers/0.38.0/#files) · [PyPI · 0.39.0 · 2026-07-03](https://pypi.org/project/diffusers/0.39.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `video`，挑一个具体的值，沿着封装层追到 `encode_video`。在 0.38.0 和 0.39.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `video` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 0.39.0 里重放一次 `encode_video` 调用，参数 `video` 最终去了哪里？把外层封装也一起查一遍。
