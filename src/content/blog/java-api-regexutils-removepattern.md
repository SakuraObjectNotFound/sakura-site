---
title: "Testing RegExUtils.removePattern with contrasting Java inputs"
description: "Give null a rehearsal before it turns up in production. In Apache Commons Lang 3.17.0, RegExUtils.removePattern(\"any\", (String) null) returns any and RegExUtils.removePattern(\"ABCabc123\", \"[a-z]\") returns ABC123."
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空值怎么处理？先让 null 在样例里走一趟。用 Apache Commons Lang 3.17.0 试一次，RegExUtils.removePattern(\"any\", (String) null) 得到 any，RegExUtils.removePattern(\"ABCabc123\", \"[a-z]\") 得到 ABC123。"
---

`RegExUtils.removePattern("any", (String) null)` yields `any` and `RegExUtils.removePattern("ABCabc123", "[a-z]")` yields `ABC123`. Run both calls again after upgrading the library and check the results against this pair.

## Run RegExUtils.removePattern
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.RegExUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(RegExUtils.removePattern("any", (String) null));
        show(RegExUtils.removePattern("ABCabc123", "[a-z]"));
        show(RegExUtils.removePattern("", ""));
        show(RegExUtils.removePattern("anyx", (String) null));
    }
}
```

## Read the return values line by line

```text
[any]
[ABC123]
[]
[anyx]
```

The final line is an additional experiment. Changing `RegExUtils.removePattern("any", (String) null)` to `RegExUtils.removePattern("anyx", (String) null)` gives `anyx`.

## Sources and further reading
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing RegExUtils.removeFirst with contrasting Java inputs](/blog/java-api-regexutils-removefirst/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`RegExUtils.removePattern("ABCabc123", "[a-z]")` returns `"ABC123"` of length 6. Compare `RegExUtils.removePattern("", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `RegExUtils.removePattern` on your own data, which input would need a different downstream action from the case returning `any`?
