---
title: "环形缓冲区向后移动一格"
description: "从零号座位往后退一步，环形队伍可没有负一号。游标从槽位零向后移动会产生负索引，八槽环需要把它折回尾部。"
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-06-10，本文首次发布于 2026-12-12。

游标从槽位零向后移动会产生负索引，八槽环需要把它折回尾部。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","8","-9"}) {
            System.out.println(Math.floorMod(Integer.parseInt(s),8));
        }
    }
}
```

## 核对输出

```text
7
0
7
```

## 同一个槽位已经换了三任住户

最近八条消息放在固定数组里。读者晚到一圈，请求序号 2，此时槽 2 的内容早已变成 10。我在槽位旁多保存一个数，看看究竟是哪一次写入。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
long[] tag = new long[8];
for (long seq = 0; seq <= 18; seq++)
    tag[Math.floorMod(seq, tag.length)] = seq;
for (long wanted : new long[]{2, 10, 11, 18}) {
    int slot = Math.floorMod(wanted, tag.length);
    System.out.println(wanted + " " + slot + " " + (tag[slot] == wanted));
}
```

**新增输出**

```text
2 2 false
10 2 false
11 3 true
18 2 true
```

写入 0 到 18 后，数组只剩 11 到 18。2、10、18 的余数都等于 2，只有最后一条仍在。取模回答地址问题，代次标签才能说明这个地址上的数据是否还属于请求。

实际启动时我会把空槽初始化为无效序号，免得默认的零冒充首条消息。这里单线程写完再读，多线程还需让标签和正文一起发布，否则读者可能读到新标签配旧正文。

## 资料与延伸阅读

- [Java SE 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [用事件序号识别会话回放的缺口](/zh/blog/java-session-sequence/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [归并资源路径中的点段](/zh/blog/java-workshop-path-normal/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

这里的除数是正容量，零容量应该在建立缓冲区时拒绝。

## 思考

从第 0 格往回走 9 步，和往回走 1 步会落在同一格吗？
