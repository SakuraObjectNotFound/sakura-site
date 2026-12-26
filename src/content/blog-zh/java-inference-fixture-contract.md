---
title: "换了推理后端，先用两个标签验收 Java 适配层"
description: "构造四份小输出，分别检查标签顺序、数组长度、浮点误差和 NaN。"
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","Inference","Testing"]
featured: false
draft: false
---

上线前有人把推理服务切到另一套设备。两边返回的数组都是 `[0.75, 0.25]`，前端却把原来可以直接通过的条目送进了人工复核。问题很可能藏在数组旁边的标签表里。

[Transformers 的模型集成合同](https://huggingface.co/blog/transformers-mic)用小样本保护特定的调用路径。[Trainium 上的运行记录](https://huggingface.co/blog/torch-neuronx-model-support)还把测试过的软件组合和脚本列出来。我们为 Java 客户端写一个微型验收样本，检查业务真正读取的那一层。

## 让故障自己报出位置

约定输入是一条固定工单，输出依次给出保留和复核两类的分数。基准为 0.75、0.25。演示允许每个分数最多偏离 0.001，前提是顺序和形状完全符合约定。

保存为 `FixtureCheck.java`，用 JDK 17 运行 `java FixtureCheck.java`。

```java
import java.util.*;

public class FixtureCheck {
    record Output(List<String> labels, double[] scores) {}
    static String check(Output o) {
        if (!o.labels().equals(List.of("keep","review"))) return "labels";
        double[] ref = {0.75, 0.25};
        if (o.scores().length != ref.length) return "shape";
        for (int i=0; i<ref.length; i++) {
            double v = o.scores()[i];
            if (!Double.isFinite(v) || Math.abs(v-ref[i]) > 0.001) return "value";
        }
        return "pass";
    }
    public static void main(String[] args) {
        var labels = List.of("keep","review");
        System.out.println(check(new Output(labels, new double[]{.7501,.2499})));
        System.out.println(check(new Output(List.of("review","keep"), new double[]{.75,.25})));
        System.out.println(check(new Output(labels, new double[]{.75})));
        System.out.println(check(new Output(labels, new double[]{Double.NaN,.25})));
    }
}
```

依次得到 `pass`、`labels`、`shape`、`value`。第二组刻意保留了两个数值，只交换标签。第三组少了一列。最后一组用 NaN 检查浮点比较。

## 把最后一个条件拆开

暂时删掉 `!Double.isFinite(v) ||`。再次运行，最后一行会变成 pass。NaN 参与减法和取绝对值，结果仍是 NaN，和阈值做大于比较会返回 false。把有限性检查放回来，样本才能挡住它。

接真实服务时保存输入文本、模型版本、标签文件版本、推理设备和原始输出。拿同一个输入跑两边，使用经过确认的参考值。允许的误差要从多次重复结果和业务阈值共同决定。若两个分数经常只差万分之一，还要加一组专门检查最终决策的样本。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `FixtureCheck.java`

## 读后有感

0.75 坐在第一列，换张桌签就能从“保留”变成“复核”。把两份一模一样的数组并排贴出来，我能盯到午休。劳驾，再往旁边挪一格，把列名也截进来。

## 思考

新服务给的是 `review=0.25, keep=0.75`，标签和分数一起换了位置。按本文的约定，测试会在哪一步停下？若以后允许客户端按名字排回来，接口说明得改哪一句？
