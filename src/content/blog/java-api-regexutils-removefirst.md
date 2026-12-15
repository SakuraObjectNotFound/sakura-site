---
title: "Testing RegExUtils.removeFirst with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, RegExUtils.removeFirst(\"any\", \"\") returns any and RegExUtils.removeFirst(\"abc\", \".?\") returns bc. The zero-length string gets a speaking part."
pubDate: 2026-03-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，RegExUtils.removeFirst(\"any\", \"\") 得到 any，RegExUtils.removeFirst(\"abc\", \".?\") 得到 bc。长度为零的字符串也有戏份。"
---

`RegExUtils.removeFirst("any", "")` yields `any` and `RegExUtils.removeFirst("abc", ".?")` yields `bc`. Run both calls again after upgrading the library and check the results against this pair.

## Run RegExUtils.removeFirst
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
        show(RegExUtils.removeFirst("any", ""));
        show(RegExUtils.removeFirst("abc", ".?"));
        show(RegExUtils.removeFirst("ABCabc123", "[a-z]"));
        show(RegExUtils.removeFirst("anyx", ""));
    }
}
```

## Read the return values line by line

```text
[any]
[bc]
[ABCbc123]
[anyx]
```

The final line is an additional experiment. Changing `RegExUtils.removeFirst("any", "")` to `RegExUtils.removeFirst("anyx", "")` gives `anyx`.

## Sources and further reading
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I compared `"any"` from `RegExUtils.removeFirst("any", "")` with `"anyx"` from `RegExUtils.removeFirst("anyx", "")`. Counting from one, the first difference is at position 4. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `RegExUtils.removeFirst` on your own data, which input would need a different downstream action from the case returning `any`?
