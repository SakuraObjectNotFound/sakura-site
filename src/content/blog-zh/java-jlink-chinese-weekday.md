---
title: "用 jlink 裁剪 Java 运行时，星期一怎么变成了 Mon？"
description: "同一个 class 在两套 JDK 21 运行时里给出了两种星期名称。用 jdeps、jlink 和一条中文断言找出缺失的区域数据。"
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","JDK 21","jlink"]
featured: false
draft: false
---

这次打包实验最小的验收样本只有三个汉字。把机器的默认语言换成英文，程序仍应按调用者指定的中文输出“星期一”。开发机上通过了，交给只有基础模块的运行时，控制台却印出 `Mon`。

[Inside Java 关于运行时的演讲简介](https://inside.java/2026/12/10/devoxxbelgium-big-runtimes-efficient-program/)把应用随身带的运行时代码也算进了讨论。自己做一次镜像，就会遇到一个具体取舍。哪些数据虽然在源码里没有对应的 import，交付时却必须带上？

## 在空目录里做两套镜像

在 Windows PowerShell 里新建一个空目录并进入，源码存为 UTF-8 的 `DayLabel.java`。用同一套 JDK 21 里的 `java`、`javac`、`jdeps` 和 `jlink`。下面的 `lean` 和 `local` 是两套运行时的输出目录，留给 `jlink` 创建。

```java
import java.time.DayOfWeek;
import java.time.format.TextStyle;
import java.util.Locale;

public class DayLabel {
    public static void main(String[] args) {
        String label = DayOfWeek.MONDAY.getDisplayName(
            TextStyle.FULL, Locale.SIMPLIFIED_CHINESE);
        System.out.println(label);
        if (!label.equals("星期一")) throw new AssertionError(label);
    }
}
```

```powershell
javac -encoding UTF-8 DayLabel.java
jdeps --print-module-deps DayLabel.class
jlink --add-modules java.base --strip-debug --output lean
jlink --add-modules java.base,jdk.localedata --include-locales=zh --strip-debug --output local
.\lean\bin\java.exe DayLabel
.\local\bin\java.exe DayLabel
```

`jdeps` 找到的静态依赖是 `java.base`。两套镜像都能加载程序。第一套在中文断言处失败，第二套通过。按照 [jlink 的区域筛选说明](https://docs.oracle.com/en/java/javase/21/docs/specs/man/jlink.html)，`--include-locales` 要与 `jdk.localedata` 搭配。

终端若显示不出中文，把最后两条命令分开执行。每跑完一条，立刻输入 `$LASTEXITCODE`。这次 `lean` 触发了断言，退出码非零，`local` 正常退出，得到 0。两条都跑完再查，就只剩后一次的结果了。

## 这三个字带来了多少额外文件

本次在 Windows 的 Oracle JDK 21.0.10 上，逐个文件累加长度，精简版共 44,617,809 字节，中文版共 45,439,535 字节，增加 821,726 字节。这个差值包含区域模块和它带入的数据。文件长度之和与压缩包大小、磁盘分配空间各有不同。

要复算第二个数字，执行 `(Get-ChildItem local -File -Recurse | Measure-Object Length -Sum).Sum`。换 JDK 发行版后，把新的文件总量和断言结果并排记录。[JDK 28 的一项调整](https://inside.java/2026/11/30/quality-heads-up/)还改变了 `--strip-debug` 对外部调试符号文件的处理。跨版本比较时要把这项变化也记进去。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `DayLabel.java`

## 读后有感

少装一个模块，镜像瘦了多少立刻就能量出来。少了中文，程序还挺礼貌地回了一声 Mon。下次先请它在英文环境里打出“星期一”，再去欣赏省下来的那串字节数。

## 思考

同一套程序要在中文发票、德语日程和英文邮件里显示星期全名。都用同一个星期一作样例。英文那份通过了，能替另两份担保吗？先在完整运行时记下哪三段输出，再拿去验精简版？
