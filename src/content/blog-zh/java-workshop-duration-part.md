---
title: "区分总分钟与时钟里的分钟位"
description: "两小时零五分，到底是 5 分钟还是 125 分钟？播放时长显示成时分秒，超过一小时后，分钟位和总分钟会出现分歧。"
pubDate: 2026-09-12
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 倒计时归零后，任务真的结束了吗

队列面板按分钟显示剩余时间。还有 59 秒和已经超时 59 秒，若都写成 0，值班人根本看不出该处理哪一条。我先把四个零点附近的时长和一个跨小时的时长排在一起。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (long sec : new long[]{-61, -59, 0, 59, 3661}) {
    var d = Duration.ofSeconds(sec);
    System.out.println(sec + " " + d.toMinutes() + " "
        + d.toMinutesPart() + " " + d.isNegative());
}
```

**新增输出**

```text
-61 -1 -1 true
-59 0 0 true
0 0 0 false
59 0 0 false
3661 61 1 false
```

总分钟向零截断，小于一分钟的正负值都会失掉方向。最后一行倒是保住了方向，却把总分钟 61 和小时内的 1 分暴露在同一张表里。字段只叫 `minutes`，下一位接手的人很容易猜错。

我把到期判断放在格式化之前。若约定恰好到点就过期，条件是负数或零。界面给尚余 59 秒的记录显示“不足一分钟”，给另一侧明确写上“已超时”。

## 资料与延伸阅读

- [Java SE 17 · Duration](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Duration.html)
- [把负时间戳拆成秒与毫秒](/zh/blog/java-workshop-epoch/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [核对银行家舍入的中点](/zh/blog/java-workshop-round-even/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

显示用分量，配额用总量，两种字段需要不同名字。

## 思考

把一小时一分钟展示为总分钟数和钟面上的分钟位，两个字段分别该填什么？
