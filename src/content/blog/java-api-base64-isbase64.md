---
title: "Testing Base64.isBase64 with contrasting Java inputs"
description: "Trace Base64.isBase64 in Apache Commons Codec 1.17.1 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-02-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
summaryZh: "用 Apache Commons Codec 1.17.1 的 Base64.isBase64 检查 Base64 字符表。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-02-12. First published on 2026-12-12.

Start with two calls. `Base64.isBase64(new byte[] { 0 })` yields `false` and `Base64.isBase64(new byte[] { 'A' })` yields `true`. Keep the pair together when checking a library upgrade.

## Run Base64.isBase64
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.Base64;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Base64.isBase64(new byte[] { 0 }));
        show(Base64.isBase64(new byte[] { 'A' }));
        show(Base64.isBase64(new byte[] { 'A', 'Z', 'a' }));
        show(Base64.isBase64(new byte[] { 'X' }));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[true]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `Base64.isBase64(new byte[] { 'A' })` to `Base64.isBase64(new byte[] { 'X' })` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `false`?
