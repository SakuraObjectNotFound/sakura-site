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

Archive date 2026-04-16. First published on 2026-12-12.

Start with two calls. `DurationFormatUtils.formatDurationISO(1L)` yields `P0Y0M0DT0H0M0.001S` and `DurationFormatUtils.formatDurationISO(0L)` yields `P0Y0M0DT0H0M0.000S`. Keep the pair together when checking a library upgrade.

## Run DurationFormatUtils.formatDurationISO
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

## Sources and further reading
- [2024 · Apache Commons Lang · DurationFormatUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/time/DurationFormatUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `P0Y0M0DT0H0M0.001S`?
