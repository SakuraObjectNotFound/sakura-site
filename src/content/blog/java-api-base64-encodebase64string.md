---
title: "Testing Base64.encodeBase64String with contrasting Java inputs"
description: "A two-minute interview for a Java helper. In Apache Commons Codec 1.17.1, Base64.encodeBase64String(StringUtils.getBytesUtf8(\"f\")) returns Zg== and Base64.encodeBase64String(StringUtils.getBytesUtf8(\"fo\")) returns Zm8=."
pubDate: 2026-03-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
summaryZh: "给这位工具类同事做个两分钟面试。用 Apache Commons Codec 1.17.1 试一次，Base64.encodeBase64String(StringUtils.getBytesUtf8(\"f\")) 得到 Zg==，Base64.encodeBase64String(StringUtils.getBytesUtf8(\"fo\")) 得到 Zm8=。"
---

`Base64.encodeBase64String(StringUtils.getBytesUtf8("f"))` yields `Zg==` and `Base64.encodeBase64String(StringUtils.getBytesUtf8("fo"))` yields `Zm8=`. Run both calls again after upgrading the library and check the results against this pair.

## Run Base64.encodeBase64String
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
        show(Base64.encodeBase64String(StringUtils.getBytesUtf8("f")));
        show(Base64.encodeBase64String(StringUtils.getBytesUtf8("fo")));
        show(Base64.encodeBase64String(StringUtils.getBytesUtf8("foo")));
        show(Base64.encodeBase64String(StringUtils.getBytesUtf8("fx")));
    }
}
```

## Read the return values line by line

```text
[Zg==]
[Zm8=]
[Zm9v]
[Zng=]
```

The final line is an additional experiment. Changing `Base64.encodeBase64String(StringUtils.getBytesUtf8("f"))` to `Base64.encodeBase64String(StringUtils.getBytesUtf8("fx"))` gives `Zng=`.

## Sources and further reading
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing Base64.isBase64 with contrasting Java inputs](/blog/java-api-base64-isbase64/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`Base64.encodeBase64String(StringUtils.getBytesUtf8("f"))` returns `"Zg=="` of length 4. Compare `Base64.encodeBase64String(StringUtils.getBytesUtf8(""))`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `Base64.encodeBase64String` on your own data, which input would need a different downstream action from the case returning `Zg==`?
