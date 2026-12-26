---
title: "Why Monday turns into Mon in a trimmed Java runtime"
description: "Run one class against two JDK 21 images and follow a failed Chinese weekday assertion back to the locale data used by jlink."
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","JDK 21","jlink"]
featured: false
draft: false
summaryZh: "同一个 class 在两套 JDK 21 运行时里给出了两种星期名称。用 jdeps、jlink 和一条中文断言找出缺失的区域数据。"
---

My acceptance test for a runtime image is three Chinese characters long. Even on a machine set to English, the caller explicitly requests the full Chinese name for Monday, 星期一. It works on the development JDK. The base-only image prints `Mon`.

An [Inside Java talk on runtimes](https://inside.java/2026/12/10/devoxxbelgium-big-runtimes-efficient-program/) considers the code that accompanies an application. Building an image brings up a practical question. Which resources must ship even though they have no corresponding import in the source?

## Build two images in a fresh directory

In Windows PowerShell, create and enter an empty directory. Save the source as `DayLabel.java` in UTF-8. Use `java`, `javac`, `jdeps` and `jlink` from the same JDK 21 installation. Leave the two output directories, `lean` and `local`, for `jlink` to create.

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

The static dependency reported by `jdeps` is `java.base`. Both images load the application. The first fails the Chinese assertion and the second passes. The [jlink guide to locale filtering](https://docs.oracle.com/en/java/javase/21/docs/specs/man/jlink.html) pairs `--include-locales` with `jdk.localedata`.

If your terminal cannot display Chinese characters, run the last two commands separately. Enter `$LASTEXITCODE` immediately after each one. Here the assertion in `lean` gives a nonzero exit code and `local` exits with 0. Wait until both have run and you will see only the second result.

## Measure the cost of those three characters

On Windows with Oracle JDK 21.0.10, the files in my lean image totalled 44,617,809 bytes. The localised image came to 45,439,535 bytes. The extra 821,726 bytes cover the locale module and its included resources. This measurement sums file lengths. Compressed size and allocated disk space can differ.

To reproduce the second measurement, run `(Get-ChildItem local -File -Recurse | Measure-Object Length -Sum).Sum`. Record the total alongside the assertion result whenever you change JDK distribution. [A change in JDK 28](https://inside.java/2026/11/30/quality-heads-up/) also affects how `--strip-debug` handles external debug symbols. Account for that when comparing versions.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `DayLabel.java`

## Reflection

The byte count tells me straight away how much space I saved. Leave out a language and the program still gives me a perfectly polite “Mon.” Next time I’ll ask it to print 星期一 in an English environment before I admire the savings.

## A question to consider

One application prints full weekday names on Chinese invoices, German calendars and English emails. Use the same Monday for all three. Does a passing English check tell you enough about the others? Which three outputs from the full runtime should go into the test for the trimmed one?
