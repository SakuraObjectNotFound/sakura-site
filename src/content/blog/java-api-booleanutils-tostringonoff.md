---
title: "Testing BooleanUtils.toStringOnOff with contrasting Java inputs"
description: "Trace BooleanUtils.toStringOnOff in Apache Commons Lang 3.17.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 BooleanUtils.toStringOnOff 输出开关协议文本。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

`BooleanUtils.toStringOnOff(true)` yields `on` and `BooleanUtils.toStringOnOff(false)` yields `off`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toStringOnOff
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.BooleanUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(BooleanUtils.toStringOnOff(true));
        show(BooleanUtils.toStringOnOff(false));
        show(BooleanUtils.toStringOnOff(null));
    }
}
```

## Read the return values line by line

```text
[on]
[off]
[null]
```

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.toStringTrueFalse with contrasting Java inputs](/blog/java-api-booleanutils-tostringtruefalse/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I would keep separate assertions for `BooleanUtils.toStringOnOff(true)` and `BooleanUtils.toStringOnOff(null)`. They return `"on"` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `BooleanUtils.toStringOnOff`.

## A question to consider

When you use `BooleanUtils.toStringOnOff` on your own data, which input would need a different downstream action from the case returning `on`?
