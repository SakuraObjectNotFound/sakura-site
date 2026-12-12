---
title: "Testing StringUtils.lastIndexOfAny with contrasting Java inputs"
description: "Trace StringUtils.lastIndexOfAny in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-10-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.lastIndexOfAny 查出最靠后的候选子串。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-10-23. First published on 2026-12-12.

Start with two calls. `StringUtils.lastIndexOfAny(null)` yields `-1` and `StringUtils.lastIndexOfAny("", new String[] {""})` yields `0`. Keep the pair together when checking a library upgrade.

## Run StringUtils.lastIndexOfAny
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.lastIndexOfAny(null));
        show(StringUtils.lastIndexOfAny("", new String[] {""}));
        show(StringUtils.lastIndexOfAny(null, new String[] {null}));
        show(StringUtils.lastIndexOfAny("x", new String[] {""}));
    }
}
```

## Read the return values line by line

```text
[-1]
[0]
[-1]
[1]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.lastIndexOfAny("", new String[] {""})` to `StringUtils.lastIndexOfAny("x", new String[] {""})` gives `1`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.substringBeforeLast with contrasting Java inputs](/blog/java-api-stringutils-substringbeforelast/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
Add adjacent matches and keep the original positions. A caller that slices or highlights text also needs to handle a missing match explicitly.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `-1`?
