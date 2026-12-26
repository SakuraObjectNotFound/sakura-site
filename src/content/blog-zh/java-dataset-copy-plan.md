---
title: "搬运训练集之前，先用 Java 列出真正要传的文件"
description: "拿两张文件清单做一次离线预演。区分缺失、等长但内容改变的文件，以及只在目标端存在的标注。"
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","Hugging Face","Data Engineering"]
featured: false
draft: false
---

训练集同步结束，两边都显示两个文件。源端的 `a.txt` 写着 cat，目标端写着 car。更巧的是，两边连文件长度都对得上。只看文件数和长度，很容易宣布任务完成。

Hugging Face 在[介绍跨存储复制的文章](https://huggingface.co/blog/hf-s3ream)里，把运行前的传输计划和结束后的目标核对分成两步。我们借用这两个检查点，用 JDK 17 在本地做一次小演习。全程只创建临时样本，不连接任何云存储。

## 先看计划，再打开目录

运行 `java CopyPlan.java`。程序在系统临时目录创建两份小清单对应的文件，只读比较两边。把最后一行的路径记下来，稍后可以检查原始内容。

```java
import java.nio.file.*;
import java.util.*;

public class CopyPlan {
    public static void main(String[] args) throws Exception {
        Path root = Files.createTempDirectory("copy-plan-");
        Path src = Files.createDirectory(root.resolve("src"));
        Path dst = Files.createDirectory(root.resolve("dst"));
        Files.writeString(src.resolve("a.txt"), "cat");
        Files.writeString(dst.resolve("a.txt"), "car");
        Files.writeString(src.resolve("b.txt"), "bird");
        Files.writeString(dst.resolve("notes.txt"), "keep");
        long total = 0;
        try (var files = Files.list(src)) {
            for (var from : files.sorted().toList()) {
                var to = dst.resolve(from.getFileName());
                if (Files.notExists(to)) System.out.println("ADD " + to.getFileName());
                else if (Files.mismatch(from, to) == -1) continue;
                else System.out.println("CHANGE " + from.getFileName());
                total = Math.addExact(total, Files.size(from));
            }
        }
        System.out.println("planned bytes " + total);
        System.out.println("fixture " + root);
    }
}
```

输出依次列出 `CHANGE a.txt`、`ADD b.txt`，计划传送 7 字节。`a.txt` 的两个版本都是 3 字节，[Files.mismatch](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html) 能找到首次不同的位置，内容完全相同才返回 −1。计划按整文件重传计算，实际采用分块复用的服务可能只需传一部分。

## 做一次失败后的复算

这 7 字节里，`bird` 占 4 个，`cat` 占 3 个。假定上次只传完了 `bird`，还欠多少？

在创建 `notes.txt` 之后加一行 `Files.copy(src.resolve("b.txt"), dst.resolve("b.txt"));`，再运行，计划应缩到 3 字节。保留这行，把源码里往 `dst` 写入的 `car` 改成 `cat`，重跑就该是 0。每次运行会另建一个临时目录，手改上一次生成的文件，下次程序看不见。

点开目标目录，`notes.txt` 还在。程序只遍历源端，目标端独有的标注留给人工确认。这份计划适用于补齐文件。若工作要求两边完全一致，验收时应另列目标端独有项，并让数据负责人确认去留。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `CopyPlan.java`

## 读后有感

源头是 cat，那头是 car。只改一个字母就能把车变回猫，按整份文件重传却要搬 3 个字节。进度条卡在 99% 时，给我一行“a.txt 还差 3 字节”就好。总算知道该去哪儿找猫了。

## 思考

今天清单里写着 cat。晚上有人改成 car，天亮前又改回 cat。两次逐字节核对都通过了。要查那辆车昨晚到底来没来过，光留这两份清单够吗？
