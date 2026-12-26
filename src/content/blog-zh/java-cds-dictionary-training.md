---
title: "Java 启动训练漏跑了一步，怎么从日志里找到它？"
description: "用 JDK 21 生成两份动态 CDS 归档，比较同一个词典类从共享归档和 JAR 加载时留下的日志。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","JVM","CDS"]
featured: false
draft: false
---
同一个词典小程序，两次都打印 3。只看这行结果，猜不出上一次启动训练有没有碰过词典。要找到证据，得把日志里的类名和来源一起留下。

[Project Leyden 的一次进展介绍](https://inside.java/2026/12/14/training-java-ahead-of-time-updates/)谈到把类加载、链接和方法分析等工作提前。这里用 JDK 21 的[动态类数据共享归档](https://docs.oracle.com/en/java/javase/21/vm/class-data-sharing.html)做一个范围更小的实验，只观察某个类从哪里加载。下面没有用到新版 JDK 的 AOT 缓存选项。

## 保持 JAR 不变，只改训练路径

新建一个目录，把程序存为 `WarmTerms.java`。下面的 PowerShell 命令里有四次 `java`。带 `ArchiveClassesAtExit` 的两次是训练，退出时把这趟运行加载的可归档类存进 `.jsa` 文件。带 `SharedArchiveFile` 的两次才是我们要比较的启动，分别读上一趟留下的归档。

只有生成 `skip.jsa` 时才传入 `skip`，让程序在查词典之前退出。读两份归档时都要查词典。打包命令里的单引号用来保护内部类名中的美元符号。

```java
import java.util.List;

public class WarmTerms {
    static final class Dictionary {
        static int count() {
            return List.of("invoice", "credit", "receipt").size();
        }
    }

    public static void main(String[] args) {
        if (args.length > 0 && args[0].equals("skip")) return;
        System.out.println(Dictionary.count());
    }
}
```

先看一下目录名。这次在 Windows 上把 JAR 放在含中文的路径中，JDK 21 打印了 `Skipping WarmTerms: Unsupported location`。两份归档都生成了，词典类却都从 JAR 加载。遇到这条警告，把源文件单独复制到路径只含英文字母和数字的空目录，从编译开始重跑。旧归档不用搬过去。

```powershell
javac WarmTerms.java
jar --create --file terms.jar WarmTerms.class 'WarmTerms$Dictionary.class'
java -XX:ArchiveClassesAtExit=terms.jsa -cp terms.jar WarmTerms
java -Xshare:on -XX:SharedArchiveFile=terms.jsa -Xlog:class+load=info:file=classes.log -cp terms.jar WarmTerms
Select-String -Path classes.log -Pattern 'WarmTerms'
java -XX:ArchiveClassesAtExit=skip.jsa -cp terms.jar WarmTerms skip
java -Xshare:on -XX:SharedArchiveFile=skip.jsa -Xlog:class+load=info:file=skip.log -cp terms.jar WarmTerms
Select-String -Path skip.log -Pattern 'WarmTerms'
```

## 对照内部类那一行

这次在 HotSpot 21.0.10 上，两个日志中的主类都来自共享归档。差别出现在 `WarmTerms$Dictionary`。

| 日志 | 词典类来源中可见的文字 |
| --- | --- |
| classes.log | `shared objects file (top)` |
| skip.log | 文件路径以 `terms.jar` 结尾 |

如果只搜主类，就会误判两次训练覆盖面相同。复现时保留同一个 JDK、JAR 和工作目录。改过源码或重新打包后，重新生成两份归档。`-Xshare:on` 很适合这次诊断，归档无法使用时应先看启动错误。

## 用到自己的服务上

挑一条启动后才会走的业务路径，例如加载商品同义词。把测试词表放在本地，训练时执行一次查询，再从类加载日志里找实际解析词表的类。拿掉这条查询，做一份对照。两组都能出结果之后，再分多次新进程测首个请求耗时。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `WarmTerms.java`

## 读后有感

两份日志里，主类都签了到。再往下看，控制台还一人发了个 3。我要是在这儿收工，词典类明明是临时从 JAR 里加载的，也能白领一份预热的功劳。

## 思考

目录里两份归档都在。翻到词典类那一行，两次来源竟然都写着 `terms.jar`。把 `skip` 从命令里删了就能交差吗？回头找找生成归档时的警告，再决定下一轮从哪一步重来。
