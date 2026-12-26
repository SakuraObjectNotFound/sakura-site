---
category: "technology"
weight: 19
titleEn: "Jiuzhang 4.0: What a Quantum Sampling Record Tells Us"
titleZh: "九章四号：读懂光量子采样的纪录与边界"
descriptionEn: "Which race did Jiuzhang 4 actually run? Read the sampling result alongside photon loss and the classical comparison."
descriptionZh: "九章四号刷新的是哪一项纪录？先认清采样赛道，再看光子损耗与经典模拟这两只秒表。"
bylineEn: "University of Science and Technology of China and collaborators · CAS report"
bylineZh: "中国科学技术大学等科研团队 · 中国科学院成果报道"
signalEn: "2026 World Internet Conference Leading Technology Award"
signalZh: "获 2026 年世界互联网大会领先科技奖"
sourceLabelEn: "Read the Chinese Academy of Sciences report"
sourceLabelZh: "阅读中国科学院成果报道"
sourceUrl: "https://www.cas.cn/yw/202605/t20260514_5109611.shtml"
sourceDate: "2026-05-14"
readBasisEn: "Based on the CAS research report and the Xinhua award report; speed estimates are the team's reported comparison on gaussian boson sampling."
readBasisZh: "依据中国科学院成果报道及新华社获奖报道。速度估算来自团队对高斯玻色采样的比较。"
authorNoteEn: "My calculator is very obliging. Feed it 3,050 divided by 8,176 and out comes a nice long decimal. It never asks why I’m dividing a photon count by a mode count. I was going to write “the fraction of photons left.” For that I’ll need a different denominator."
authorNoteZh: "计算器挺好说话的。拿 3,050 去除以 8,176，立刻给我一串小数，也不问一句，您拿光子个数除以模式数，打算算出个什么来？我要写的可是“还剩几成光子”。这下得另找一个分母了。"
questionEn: "A classmate reads the report twice. “Did they really leave a classical computer running that long? What was it running?” Which question is easier to answer once the other is settled?"
questionZh: "同桌把报道翻了两遍，问我“那台经典计算机真开着跑了这么久？跑的什么呀？”这两句，先答哪句比较省口舌？"
publicDomain: false
---
## What is being sampled?

Picture a blank table with one column for each distinguishable channel in an optical circuit. Run the experiment once and enter the photon detection results for each channel. One sample is the whole row of results taken together.

That table is just a sketch. The Chinese Academy of Sciences [reported Jiuzhang 4.0](https://www.cas.cn/yw/202605/t20260514_5109611.shtml) in May 2026. [Xinhua later reported](https://www.cas.cn/cm/202611/t20261102_5123319.shtml) that the device received a World Internet Conference Leading Technology Award. Jiuzhang 4.0 performs Gaussian boson sampling. Given an optical circuit, the task is to draw detection patterns from the distribution associated with it. Another run needn’t produce the same row.

## Why photon loss matters

Try giving each figure in the report a label of its own.

- 1,024 squeezed-state inputs describe the light prepared for the circuit.
- 8,176 modes count the channels the apparatus can distinguish. Think of the columns in the sketch.
- Up to 3,050 photons were manipulated and detected. That figure counts photons. It tells us neither how many samples were taken nor how many photons every run produced.

Photons lost in optical components change the output distribution and can change how difficult the task is to simulate on a classical computer. That’s a reason to read about the light sources, circuit design and overall efficiency before jumping to the speed comparison.

## Three details worth keeping together

Here’s one way to tell a friend about it. “Jiuzhang 4.0 performs Gaussian boson sampling. In the experiment the team manipulated and detected up to 3,050 photons. The speed comparison uses an estimate of how long a specified classical algorithm would take to simulate that sampling task.”

Keep the word “estimate.” As classical simulation methods improve, the baseline for the comparison can change.
