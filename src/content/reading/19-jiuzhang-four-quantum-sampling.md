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
authorNoteEn: "I can see myself leading with an impressive string of zeroes. All a friend has to ask is “Faster at what?” and I’m back to rereading the announcement. I’d like to be able to describe a single sample before I give that enormous number an airing."
authorNoteZh: "要把这条消息讲给朋友听，我怕自己一激动，张嘴先报一长串零。朋友只要追一句“快的是哪一步”，我就得把新闻翻回去。现在我宁愿先把“一次采样”说清楚，再给那个惊人的倍数找个坐得稳的位置。"
questionEn: "You have two sentences on a museum label. Do you spend them on the speedup and the assumptions behind the classical estimate, or on how the machine produces a sample?"
questionZh: "一张展签只够写两句话。写进速度倍数和经典模拟的估算前提，还是把位置留给这台机器怎样取得一个样本？"
publicDomain: false
---

## What is being sampled?

The Chinese Academy of Sciences [reported Jiuzhang 4.0](https://www.cas.cn/yw/202605/t20260514_5109611.shtml) in May 2026. [Xinhua later reported](https://www.cas.cn/cm/202611/t20261102_5123319.shtml) that it received a World Internet Conference Leading Technology Award. The device addresses Gaussian boson sampling, a task that asks for samples of photon detection patterns from a specified optical circuit.

The distinction matters when reading the speed headline. The comparison is with a classical simulation of the specific sampling problem, using the hardware and algorithms specified in the report. The classical runtime is an estimate. It helps characterize the experimental result and can change as simulation methods improve.

## Why photon loss matters

The report describes 1,024 squeezed-state inputs in a circuit with 8,176 modes. The team detected and manipulated up to 3,050 photons in the experiment. These figures describe three different things. Inputs describe prepared states, modes are channels the optical setup can distinguish, and the detected photon count describes one aspect of the resulting measurement.

When optical components lose photons, the output distribution changes. That affects the experiment and can change how difficult the circuit is to simulate classically. This is why the report spends time on better sources, circuit architecture and overall efficiency before presenting its speed estimate.

## Three details worth keeping together

When sharing the result, keep the task, the measured experimental result and the assumptions of the classical baseline in the same sentence or paragraph. The photonic engineering and the comparison are both meaningful when those details travel with the headline.
