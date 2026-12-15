---
title: "因果注意力实际允许多少位置对"
description: "坐在第一排的词元只能看自己，最后一排倒是全看见了。长度为 n 的因果序列，每个位置能看见自己和前面的词元。这里计算可见位置对数，用来核对小型掩码。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-11-11，本文首次发布于 2026-12-12。

长度为 n 的因果序列，每个位置能看见自己和前面的词元。这里计算可见位置对数，用来核对小型掩码。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","3","8"}) {
            System.out.println((long)Integer.parseInt(s)*(Integer.parseInt(s)+1L)/2);
        }
    }
}
```

## 核对输出

```text
1
6
36
```

## 把两封信放进同一个窗口

我把长度为 3 和 2 的两封短信拼成一行送进模型。两封信属于不同读者，第二封的第一个词元只能看自己。普通的五阶下三角有 15 个格子，哪几个应该被涂掉？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
int[] doc = {0, 0, 0, 1, 1};
int visible = 0;
for (int row = 0; row < doc.length; row++) {
    var line = new StringBuilder();
    for (int col = 0; col < doc.length; col++) {
        boolean ok = col <= row && doc[row] == doc[col];
        line.append(ok ? '#' : '.');
        if (ok) visible++;
    }
    System.out.println(line);
}
System.out.println(visible);
```

**新增输出**

```text
#....
##...
###..
...#.
...##
9
```

行是发问的位置，列是可读取的位置。前 3 行仍有 6 格，后两行只剩 1 格和 2 格。少掉的 6 格恰好是第二封的两个位置各自回望第一封的三个位置。只防止偷看未来，挡不住后一封读取前一封。

我的回归检查会点名第 4 行第 1 列必须关闭、第 5 行第 4 列必须打开。只核对总数 9 还不够，开错一格再关错一格，总数照样漂亮。这里检验的是可见关系，不能据此推算内核会跳过多少计算。

## 资料与延伸阅读

- [把上下文长度换算成缓存页数](/zh/blog/java-ai-workshop-cache-pages/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [为单层注意力缓存估算字节数](/zh/blog/java-ai-workshop-kv-size/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

掩码里允许的格子数与执行器实际分配的显存是两种量。

## 思考

第九个词元加入后，多出来的可见位置对有哪些？把它们在九行九列的图上圈出来。
