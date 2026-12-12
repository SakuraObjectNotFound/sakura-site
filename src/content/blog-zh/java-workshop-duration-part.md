---
title: "区分总分钟与时钟里的分钟位"
description: "播放时长显示成时分秒，超过一小时后，分钟位和总分钟会出现分歧。"
pubDate: 2026-09-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-09-12，本文首次发布于 2026-12-12。

播放时长显示成时分秒，超过一小时后，分钟位和总分钟会出现分歧。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"PT61M","PT2H","PT59M"}) {
            System.out.println(Duration.parse(s).toMinutesPart());
        }
    }
}
```

## 核对输出

```text
1
0
59
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [核对银行家舍入的中点](/zh/blog/java-workshop-round-even/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
显示用分量，配额用总量，两种字段需要不同名字。

## 思考
这三个返回值中，哪一个最应该作为回归用例？如果只保留它，还会漏掉哪种输入？
