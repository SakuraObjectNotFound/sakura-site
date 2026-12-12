---
title: "Testing DurationFormatUtils.formatDurationISO with contrasting Java inputs"
description: "Trace DurationFormatUtils.formatDurationISO in Apache Commons Lang 3.17.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 DurationFormatUtils.formatDurationISO 按 ISO 风格输出时长。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

`DurationFormatUtils.formatDurationISO(1L)` yields `P0Y0M0DT0H0M0.001S` and `DurationFormatUtils.formatDurationISO(0L)` yields `P0Y0M0DT0H0M0.000S`. Run both calls again after upgrading the library and check the results against this pair.

## Run DurationFormatUtils.formatDurationISO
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

## Read the return values line by line

```text
[P0Y0M0DT0H0M0.001S]
[P0Y0M0DT0H0M0.000S]
[P0Y0M0DT0H0M0.010S]
```

## Sources and further reading
- [2024 · Apache Commons Lang · DurationFormatUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/time/DurationFormatUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I compared `"P0Y0M0DT0H0M0.001S"` from `DurationFormatUtils.formatDurationISO(1L)` with `"P0Y0M0DT0H0M0.010S"` from `DurationFormatUtils.formatDurationISO(10L)`. Counting from one, the first difference is at position 16. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `DurationFormatUtils.formatDurationISO` on your own data, which input would need a different downstream action from the case returning `P0Y0M0DT0H0M0.001S`?
