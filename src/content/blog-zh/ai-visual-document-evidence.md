---
title: "模型读懂了图表，还是猜中了旁边的文字"
description: "做五组视觉对照，分离图形判断、阅读顺序、区域定位与表格推理。"
pubDate: "2026-12-22"
firstPublished: "2026-12-22"
tags: ["AI Research", "AI News", "AI 资讯", "Mistral AI"]
draft: false
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://mistral.ai/news/ocr-4/", "publisher": "Mistral AI"}
---

给表格放两张形状相近、方向相反的小箭头，文字说明都写“趋势”。先交换两张图，接着只交换说明，最后遮掉图片。若三次回答完全相同，回查任务是否真的要求看图，再检查模型圈出的区域。

各节月日对应 2026 年的公告或论文版本。以下练习由本站设计，用来复查这些技术在具体任务里的表现。

<span id="case-ai-research-2601-06521"></span>

## 01-10 · BabyVision 为什么要考模型看图形

BabyVision 讨论视觉推理。给题目换一组颜色而保留所有连线，正确终点也应保持不变。

**把图形转过来再问一次**

在纸上画一条从圆点出发的线，配三条干扰线。让模型选出与圆点连通的端点，然后把整张图转 90 度，标签随图移动。

如果第一次答对，第二次选的仍是屏幕右上角，先检查它到底跟踪了哪条线。把猜错的端点和转动前后的位置记在一起，比单记一对一错更有用。

[BabyVision: Visual Reasoning Beyond Language · arXiv v1 · 2026-01-10](https://arxiv.org/abs/2601.06521v1)

<span id="case-ai-research-2603-13398"></span>

## 03-11 · 用两栏文档检查千帆 OCR 的阅读顺序

千帆 OCR 处理的是整页文档。假设一页只错了一处换栏，逐字核对甚至可以得满分，读出的意思却已变了。

**先做一页能看出错序的样稿**

在左栏写“订单已发出”和“包裹明天到”，右栏写“发票已开具”和“请查收邮件”。这是一张自制测试页，预期读法是先读完左栏，再读右栏。给四句话依次标上 A、B、C、D。

假如转写结果是 A、C、B、D，四句话里的字可能全对，读者却要在包裹和发票之间来回跳。此时可以对照模型给出的版面信息，看看四个文本块的位置是否正确，再检查导出 Markdown 时的拼接顺序。

### 怎样记录一次测试

分别保存原图、版面信息和转写文本。按块比对用字，再为相邻的 A→B、B→C、C→D 三次衔接逐项打勾。把两栏间距缩小后重试，看看先出现的是错字还是错序。这里的四句话用于说明检查方法，论文的评测数据见下方原文。

[Qianfan-OCR: A Unified End-to-End Model for Document Intelligence · arXiv v1 · 2026-03-11](https://arxiv.org/abs/2603.13398v1)

<span id="case-ai-research-2605-10616"></span>

## 05-11 · MulTaBench 追问表格里的图片究竟贡献了什么

MulTaBench 把图像和表格放在同一道题里。若遮去照片仍能答对，行号或价格就可能泄露了答案。

**给商品表换一列照片**

做一张只含编号、价格和照片的表格，问哪一行是条纹杯。先遮住照片，再恢复原图，最后只交换条纹杯和纯色杯的照片。

把三次选择的行号并排放好。若交换照片后答案跟着图片走，再换一套随机编号重试，可以进一步检查模型有没有依赖编号规律。

[MulTaBench: Benchmarking Multimodal Tabular Learning with Text and Image · arXiv v1 · 2026-05-11](https://arxiv.org/abs/2605.10616v1)

<span id="case-ai-research-2605-27365"></span>

## 05-26 · LocateAnything 如何一次表示一个边框

LocateAnything 的定位问题可以从一把尺子入手。横坐标差十个像素，放到宽度减半的截图上，只相当于差五个像素。

**同一按钮，两个坐标系**

在 800 像素宽的截图里，假设按钮的左右边界是 200 和 320。把整张图等比缩到 400 像素宽，预期边界就变成 100 和 160。

先把两个预测框换到相同尺度，再比中心偏移和宽度变化。中心点落在按钮上，边框仍可能覆盖隔壁的控件，这会直接影响后续标注。

[LocateAnything: Fast and High-Quality Vision-Language Grounding with Parallel Box Decoding · arXiv v1 · 2026-05-26](https://arxiv.org/abs/2605.27365v1)

<span id="case-ai-desk-ocr-block-location"></span>

## 06-23 · Mistral OCR 4 给识别结果附上位置，复核一张扫描表更容易了

Mistral AI 发布 OCR 4，在提取的文字之外提供位置边框、块类型和置信度等信息。复核者可以把一个可疑数值对应到原页上的区域。 [Mistral AI · 2026-06-23](https://mistral.ai/news/ocr-4/)

**数量和单价换了位置**

可以自己做一张扫描练习表：第二列写数量 8，第三列写单价 18，在表尾再放一个页码 8。提取后查看数量来自哪一行、哪一列以及哪个框。文字为 8 并不足以证明它是数量；坐标把第一个 8 与页脚那个 8 区分开来。

## 读后有感

读对数字却圈错行，仍然会让下一位复核者找不到证据。我会把定位单独评分。

## 思考

哪些改动应该改变答案，哪些只该改变证据坐标？
