---
title: "归并资源路径中的点段"
description: "路径拐进两个点，又绕回了哪一层目录？构建清单里出现了指向同一资源的相对路径，先归并点段再比较键。"
pubDate: 2026-05-08
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 清单里的一行路径究竟相对谁

构建清单存放在 `book/pages`，图片条目写的是 `../img/a.png`。如果索引器直接拿条目当站点根目录下的路径，归并多少次都找不到预期资源。我把相同的条目放进两份清单试了一次。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
Path ref = Path.of("../img/a.png");
for (String dir : new String[]{"book/pages", "notes/pages"}) {
    Path base = Path.of(dir);
    Path target = base.resolve(ref).normalize();
    System.out.println(target.toString().replace('\\', '/'));
    System.out.println(base.relativize(target).equals(ref));
}
```

**新增输出**

```text
book/img/a.png
true
notes/img/a.png
true
```

两次相对路径的往返都成功，落点却完全不同。因此只用条目原文做去重键，会误删一张图片。我先取得清单所在目录，再合并相对路径，最后按归并后的项目内路径比较。

整个实验没有打开文件。这恰好限定了结论，构建时可提前查出名字冲突，至于文件是否存在或两个名字是否指向同一对象，仍需对实际文件系统做检查。

## 资料与延伸阅读

- [Java SE 17 · Path](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Path.html)
- [从下载地址保留原始转义](/zh/blog/java-workshop-uri-raw/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [保留导入行末尾的空列](/zh/blog/java-workshop-csv-tail/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

这是词法路径处理；符号链接需要文件系统信息才能解析。

## 思考

两个输入都得到 a/b。若 a 是指向另一处目录的符号链接，单看归并后的文本还能判定文件身份吗？
