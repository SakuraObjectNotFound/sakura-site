---
title: "Testing CharSequenceUtils.subSequence with contrasting Java inputs"
description: "Trace CharSequenceUtils.subSequence in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-09-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 CharSequenceUtils.subSequence 截取字符序列的一段。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`CharSequenceUtils.subSequence("012", 0)` yields `012` and `CharSequenceUtils.subSequence("012", 2)` yields `2`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharSequenceUtils.subSequence
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharSequenceUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharSequenceUtils.subSequence("012", 0));
        show(CharSequenceUtils.subSequence("012", 2));
        show(CharSequenceUtils.subSequence("012", 1));
        show(CharSequenceUtils.subSequence("13", 0));
    }
}
```

## Read the return values line by line

```text
[012]
[2]
[12]
[13]
```

The final line is an additional experiment. Changing `CharSequenceUtils.subSequence("012", 0)` to `CharSequenceUtils.subSequence("13", 0)` gives `13`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharSequenceUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSequenceUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`CharSequenceUtils.subSequence("012", 2)` returned `"2"`. When I tried `CharSequenceUtils.subSequence("", 2)`, it threw `StringIndexOutOfBoundsException`. A guard on the return value would never run in that case. I would keep a separate `assertThrows` test for this input.

## A question to consider

When you use `CharSequenceUtils.subSequence` on your own data, which input would need a different downstream action from the case returning `012`?
