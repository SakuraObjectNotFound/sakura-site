---
title: "计算无补零音频窗口的帧数"
description: "音频还剩半个窗口，也想算一帧？窗口长 400 个采样点、步长 160，只保留完整窗口。边界正好多出一个步长时，帧数才会再增加。"
pubDate: 2026-09-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-09-03，本文首次发布于 2026-12-12。

窗口长 400 个采样点、步长 160，只保留完整窗口。边界正好多出一个步长时，帧数才会再增加。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"399","400","560"}) {
            System.out.println(Math.max(0, Integer.parseInt(s)<400 ? 0 : 1+(Integer.parseInt(s)-400)/160));
        }
    }
}
```

## 核对输出

```text
0
1
2
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [给向量索引估算原始载荷](/zh/blog/java-ai-workshop-embedding-bytes/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

启用居中补零后需要另一套帧数公式，前处理配置也应写入模型清单。

## 思考

样本数从 400 增到 559，多出的 159 个采样点为什么还凑不出第二帧？
