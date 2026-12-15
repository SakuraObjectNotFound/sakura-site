---
title: "将字节显示为十六进制（Hex.encodeHexString）"
description: "给旧代码留张合影，升级后照着认人。用 Apache Commons Codec 1.17.1 试一次，Hex.encodeHexString(new byte[] { 10 }, true) 得到 0a，Hex.encodeHexString(new byte[] { 10 }, false) 得到 0A。"
pubDate: 2026-04-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
---

`Hex.encodeHexString(new byte[] { 10 }, true)` 得到 `0a`，而 `Hex.encodeHexString(new byte[] { 10 }, false)` 得到 `0A`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 Hex.encodeHexString
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.Hex;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Hex.encodeHexString(new byte[] { 10 }, true));
        show(Hex.encodeHexString(new byte[] { 10 }, false));
    }
}
```

## 逐行核对返回值

```text
[0a]
[0A]
```

## 资料与延伸阅读
- [2024 · Apache Commons Codec · HexTest.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/HexTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

我把 `Hex.encodeHexString(new byte[] { 10 }, false)` 的结果 `"0A"` 和 `Hex.encodeHexString(new byte[] { 0 }, false)` 的结果 `"00"` 并排写下。两串文本从第 2 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `Hex.encodeHexString` 用在自己的数据里，哪一种输入必须与 `0a` 对应的情况分开处理？
