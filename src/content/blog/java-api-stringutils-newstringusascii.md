---
title: "Testing StringUtils.newStringUsAscii with contrasting Java inputs"
description: "Trace StringUtils.newStringUsAscii in Apache Commons Codec 1.17.1 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-05-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
summaryZh: "用 Apache Commons Codec 1.17.1 的 StringUtils.newStringUsAscii 从 ASCII 字节恢复文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-05-25. First published on 2026-12-12.

Start with two calls. `StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v"))` yields `foo` and `StringUtils.newStringUsAscii(Base64.decodeBase64("Zg=="))` yields `f`. Keep the pair together when checking a library upgrade.

## Run StringUtils.newStringUsAscii
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.Base64;
import org.apache.commons.codec.binary.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v")));
        show(StringUtils.newStringUsAscii(Base64.decodeBase64("Zg==")));
        show(StringUtils.newStringUsAscii(Base64.decodeBase64("Zm8=")));
        show(StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9vx")));
    }
}
```

## Read the return values line by line

```text
[foo]
[f]
[fo]
[foo]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v"))` to `StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9vx"))` gives `foo`.

## Sources and further reading
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.removeFirst with contrasting Java inputs](/blog/java-api-stringutils-removefirst/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
Before applying the rule to user text, add an accented letter, a full-width digit or a mixed-case sample. Protocol fields and display names often need different character ranges.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `foo`?
