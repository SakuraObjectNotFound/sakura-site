---
title: "Testing StringUtils.newStringUsAscii with contrasting Java inputs"
description: "Make a prediction and let Java grade it. In Apache Commons Codec 1.17.1, StringUtils.newStringUsAscii(Base64.decodeBase64(\"Zm9v\")) returns foo and StringUtils.newStringUsAscii(Base64.decodeBase64(\"Zg==\")) returns f."
pubDate: 2026-05-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
summaryZh: "猜完再跑，Java 会给几分？用 Apache Commons Codec 1.17.1 试一次，StringUtils.newStringUsAscii(Base64.decodeBase64(\"Zm9v\")) 得到 foo，StringUtils.newStringUsAscii(Base64.decodeBase64(\"Zg==\")) 得到 f。"
---

`StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v"))` yields `foo` and `StringUtils.newStringUsAscii(Base64.decodeBase64("Zg=="))` yields `f`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.newStringUsAscii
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

The final line is an additional experiment. Changing `StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v"))` to `StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9vx"))` gives `foo`.

## Sources and further reading
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.removeFirst with contrasting Java inputs](/blog/java-api-stringutils-removefirst/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9vx"))` returns `"foo"` of length 3. Compare `StringUtils.newStringUsAscii(Base64.decodeBase64("x"))`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.newStringUsAscii` on your own data, which input would need a different downstream action from the case returning `foo`?
