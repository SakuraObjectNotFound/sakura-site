---
title: "按 ISO 风格输出时长（DurationFormatUtils.formatDurationISO）"
description: "方法名没讲完的故事，让两个输入接着讲。用 Apache Commons Lang 3.17.0 试一次，DurationFormatUtils.formatDurationISO(1L) 得到 P0Y0M0DT0H0M0.001S，DurationFormatUtils.formatDurationISO(0L) 得到 P0Y0M0DT0H0M0.000S。"
pubDate: 2026-04-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`DurationFormatUtils.formatDurationISO(1L)` 得到 `P0Y0M0DT0H0M0.001S`，而 `DurationFormatUtils.formatDurationISO(0L)` 得到 `P0Y0M0DT0H0M0.000S`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 DurationFormatUtils.formatDurationISO
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.time.DurationFormatUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(DurationFormatUtils.formatDurationISO(1L));
        show(DurationFormatUtils.formatDurationISO(0L));
        show(DurationFormatUtils.formatDurationISO(10L));
    }
}
```

## 逐行核对返回值

```text
[P0Y0M0DT0H0M0.001S]
[P0Y0M0DT0H0M0.000S]
[P0Y0M0DT0H0M0.010S]
```

## 资料与延伸阅读
- [2024 · Apache Commons Lang · DurationFormatUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/time/DurationFormatUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

我把 `DurationFormatUtils.formatDurationISO(1L)` 的结果 `"P0Y0M0DT0H0M0.001S"` 和 `DurationFormatUtils.formatDurationISO(10L)` 的结果 `"P0Y0M0DT0H0M0.010S"` 并排写下。两串文本从第 16 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `DurationFormatUtils.formatDurationISO` 用在自己的数据里，哪一种输入必须与 `P0Y0M0DT0H0M0.001S` 对应的情况分开处理？
