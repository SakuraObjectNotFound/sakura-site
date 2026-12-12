---
title: "Testing CaseUtils.toCamelCase with contrasting Java inputs"
description: "Trace CaseUtils.toCamelCase in Apache Commons Text 1.13.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 CaseUtils.toCamelCase 从分词字段生成驼峰名称。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-01-11. First published on 2026-12-12.

Start with two calls. `CaseUtils.toCamelCase("tocamelcase", true)` yields `Tocamelcase` and `CaseUtils.toCamelCase("tocamelcase", false)` yields `tocamelcase`. Keep the pair together when checking a library upgrade.

## Run CaseUtils.toCamelCase
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.CaseUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CaseUtils.toCamelCase("tocamelcase", true));
        show(CaseUtils.toCamelCase("tocamelcase", false));
        show(CaseUtils.toCamelCase("TO CAMEL CASE", true, null));
        show(CaseUtils.toCamelCase("tocamelcasex", true));
    }
}
```

## Read the return values line by line

```text
[Tocamelcase]
[tocamelcase]
[ToCamelCase]
[Tocamelcasex]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `CaseUtils.toCamelCase("tocamelcase", true)` to `CaseUtils.toCamelCase("tocamelcasex", true)` gives `Tocamelcasex`.

## Sources and further reading
- [2024 · Apache Commons Text · CaseUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/CaseUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
Before applying the rule to user text, add an accented letter, a full-width digit or a mixed-case sample. Protocol fields and display names often need different character ranges.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `Tocamelcase`?
