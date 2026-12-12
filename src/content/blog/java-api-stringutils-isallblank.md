---
title: "Testing StringUtils.isAllBlank with contrasting Java inputs"
description: "Trace StringUtils.isAllBlank in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.isAllBlank 判断一组字段是否全部空白。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-04-23. First published on 2026-12-12.

Start with two calls. `StringUtils.isAllBlank(null, "a")` yields `false` and `StringUtils.isAllBlank(null, " ")` yields `true`. Keep the pair together when checking a library upgrade.

## Run StringUtils.isAllBlank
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
        show(StringUtils.isAllBlank(null, "a"));
        show(StringUtils.isAllBlank(null, " "));
        show(StringUtils.isAllBlank("  bob  ", null));
        show(StringUtils.isAllBlank(null, "ax"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[false]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.isAllBlank(null, "a")` to `StringUtils.isAllBlank(null, "ax")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.lastOrdinalIndexOf with contrasting Java inputs](/blog/java-api-stringutils-lastordinalindexof/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
Record a missing field, an empty string and an explicitly supplied value separately at the API boundary. If those states are collapsed early, their original intent cannot be recovered.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `false`?
