---
title: "Testing StringUtils.stripEnd with contrasting Java inputs"
description: "Trace StringUtils.stripEnd in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.stripEnd 删除结尾的指定字符。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-01-14. First published on 2026-12-12.

Start with two calls. `StringUtils.stripEnd("  abc  ", "")` yields `"  abc  "` and `StringUtils.stripEnd("        ", "")` yields `"        "`. Keep the pair together when checking a library upgrade.

## Run StringUtils.stripEnd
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
        show(StringUtils.stripEnd("  abc  ", ""));
        show(StringUtils.stripEnd("        ", ""));
        show(StringUtils.stripEnd("  abc  ", " "));
        show(StringUtils.stripEnd("  abc  x", ""));
    }
}
```

## Read the return values line by line

```text
[  abc  ]
[        ]
[  abc]
[  abc  x]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.stripEnd("  abc  ", "")` to `StringUtils.stripEnd("  abc  x", "")` gives `"  abc  x"`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isBlank with contrasting Java inputs](/blog/java-api-stringutils-isblank/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
Pass the first output through the same rule a second time. Check whether another transformation occurs before reusing processed fields in a retried import.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `"  abc  "`?
