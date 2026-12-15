---
title: "归并资源路径中的点段"
description: "路径拐进两个点，又绕回了哪一层目录？构建清单里出现了指向同一资源的相对路径，先归并点段再比较键。"
pubDate: 2026-05-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-05-08，本文首次发布于 2026-12-12。

构建清单里出现了指向同一资源的相对路径，先归并点段再比较键。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.nio.file.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a/./b","a/x/../b","a/../c"}) {
            System.out.println(Path.of(s).normalize().toString().replace('\\','/'));
        }
    }
}
```

## 核对输出

```text
a/b
a/b
c
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [保留导入行末尾的空列](/zh/blog/java-workshop-csv-tail/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

这是词法路径处理；符号链接需要文件系统信息才能解析。

## 思考

两个输入都得到 a/b。若 a 是指向另一处目录的符号链接，单看归并后的文本还能判定文件身份吗？
