---
title: "Testing Base64.encodeBase64String with contrasting Java inputs"
description: "Trace Base64.encodeBase64String in Apache Commons Codec 1.17.1 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-03-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
summaryZh: "用 Apache Commons Codec 1.17.1 的 Base64.encodeBase64String 将字节编码为 Base64 字符串。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-03-24. First published on 2026-12-12.

Start with two calls. `Base64.encodeBase64String(StringUtils.getBytesUtf8("f"))` yields `Zg==` and `Base64.encodeBase64String(StringUtils.getBytesUtf8("fo"))` yields `Zm8=`. Keep the pair together when checking a library upgrade.

## Run Base64.encodeBase64String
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `Base64.encodeBase64String(StringUtils.getBytesUtf8("f"))` to `Base64.encodeBase64String(StringUtils.getBytesUtf8("fx"))` gives `Zng=`.

## Sources and further reading
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing Base64.isBase64 with contrasting Java inputs](/blog/java-api-base64-isbase64/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `Zg==`?
